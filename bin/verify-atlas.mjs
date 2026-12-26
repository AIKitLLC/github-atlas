#!/usr/bin/env node
// Zero-dependency verifier for Change Atlas (https://github-atlas.com)
// Compatible with Node.js >= 20 and GitHub Actions ($GITHUB_STEP_SUMMARY).
import { createHash } from 'node:crypto';
import { appendFileSync } from 'node:fs';

const VERIFIER_VERSION = '1.1.0';
const BASE = (process.env.ATLAS_BASE_URL ?? 'https://github-atlas.com').replace(/\/+$/, '');
const EXPECTED_CORPUS_SHA256 =
  '6f1d83ca77f023e36f048af8b94c206b2c6360e4b82863c4f5247971d7dca512';
const EXPECTED_LM_SHA256 =
  '1169dae1d06dde676f8820a0881e962f034cd288a6956432a30537e13a307bc4';
const REPO_SLUG_RE = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/;

function parseBool(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  const normalized = String(value).trim().toLowerCase();
  if (['true', '1', 'yes', 'on'].includes(normalized)) return true;
  if (['false', '0', 'no', 'off'].includes(normalized)) return false;
  throw new Error(`Invalid boolean value: ${value}`);
}

function parseArgs(argv) {
  const opts = {
    repo: (process.env.ATLAS_REPO ?? '').trim(),
    verifyMcp: parseBool(process.env.ATLAS_VERIFY_MCP, true),
    verifyCorpus: parseBool(process.env.ATLAS_VERIFY_CORPUS, true),
    verifySbom: parseBool(process.env.ATLAS_VERIFY_SBOM, false),
    summaryFile: (process.env.GITHUB_STEP_SUMMARY ?? '').trim(),
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--sbom') {
      opts.verifySbom = true;
    } else if (arg === '--no-sbom') {
      opts.verifySbom = false;
    } else if (arg.startsWith('--verify-sbom=')) {
      opts.verifySbom = parseBool(arg.slice('--verify-sbom='.length), false);
    } else if (arg === '--no-mcp') {
      opts.verifyMcp = false;
    } else if (arg.startsWith('--verify-mcp=')) {
      opts.verifyMcp = parseBool(arg.slice('--verify-mcp='.length), true);
    } else if (arg === '--no-corpus') {
      opts.verifyCorpus = false;
    } else if (arg.startsWith('--verify-corpus=')) {
      opts.verifyCorpus = parseBool(arg.slice('--verify-corpus='.length), true);
    } else if (arg === '--repo' && i + 1 < argv.length) {
      opts.repo = argv[++i].trim();
    } else if (arg.startsWith('--repo=')) {
      opts.repo = arg.slice('--repo='.length).trim();
    } else if (arg === '--summary-file' && i + 1 < argv.length) {
      opts.summaryFile = argv[++i].trim();
    } else if (arg.startsWith('--summary-file=')) {
      opts.summaryFile = arg.slice('--summary-file='.length).trim();
    } else if (arg === '--help' || arg === '-h') {
      console.log(`Usage: node bin/verify-atlas.mjs [options]
  --repo <owner/repo>     Optional repo slug for Job Summary link & badge probe
  --verify-mcp=<bool>     Verify /mcp initialize and /mcp/server.json (default: true)
  --no-mcp                Disable MCP checks
  --verify-corpus=<bool>  Verify corpus JSONs, scorecard, and /feed.xml (default: true)
  --no-corpus             Disable corpus/feed checks
  --sbom                  Verify /corpus/sbom-cyclonedx-v1.json and /.well-known/sbom
  --verify-sbom=<bool>    Enable/disable CycloneDX SBOM checks (default: false)
  --summary-file <path>   Write Markdown summary table (default: $GITHUB_STEP_SUMMARY)`);
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  if (opts.repo && !REPO_SLUG_RE.test(opts.repo)) {
    throw new Error(`Invalid --repo slug "${opts.repo}" (expected owner/repo)`);
  }
  return opts;
}

const results = [];

function recordResult(row) {
  results.push(row);
  const meta = [
    row.bytes !== undefined ? `bytes=${row.bytes}` : '',
    row.sha16 ? `sha256=${row.sha16}...` : '',
    row.details ?? '',
  ]
    .filter(Boolean)
    .join(' ');
  const prefix = row.status === 'PASS' ? 'PASS' : row.status === 'INFO' ? 'INFO' : 'FAIL';
  const line = `${prefix} ${row.target}${meta ? ` ${meta}` : ''}`;
  if (prefix === 'FAIL') console.error(line);
  else console.log(line);
}

async function runCheck(group, target, fn) {
  try {
    const info = await fn();
    recordResult({
      group,
      target,
      status: info.status ?? 'PASS',
      bytes: info.bytes,
      sha16: info.sha16,
      details: info.details,
    });
    return info.status !== 'FAIL';
  } catch (err) {
    recordResult({
      group,
      target,
      status: 'FAIL',
      details: err instanceof Error ? err.message : String(err),
    });
    return false;
  }
}

async function checkMcpInitialize() {
  return runCheck('MCP', '/mcp (initialize)', async () => {
    const res = await fetch(`${BASE}/mcp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: {
          protocolVersion: '2026-07-28',
          capabilities: {},
          clientInfo: { name: 'verify-atlas', version: VERIFIER_VERSION },
        },
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = await res.json();
    const proto = body?.result?.protocolVersion;
    if (!proto) throw new Error('missing result.protocolVersion');
    return { details: `protocolVersion=${proto} stateless=${body?.result?.stateless}` };
  });
}

async function checkJsonEndpoint(group, path, validate) {
  return runCheck(group, path, async () => {
    const res = await fetch(`${BASE}${path}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = Buffer.from(await res.arrayBuffer());
    const sha = createHash('sha256').update(raw).digest('hex');
    const parsed = JSON.parse(raw.toString('utf8'));
    const details = validate(parsed, sha);
    return { bytes: raw.length, sha16: sha.slice(0, 16), details };
  });
}

async function checkAtomFeed(path) {
  return runCheck('Feed', path, async () => {
    const res = await fetch(`${BASE}${path}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = Buffer.from(await res.arrayBuffer());
    const text = raw.toString('utf8');
    if (!text.includes('<feed') || !text.includes('</feed>')) {
      throw new Error('response is not a valid Atom <feed>');
    }
    const entries = (text.match(/<entry[\s>]/g) ?? []).length;
    if (entries === 0) throw new Error('Atom feed has 0 <entry> elements');
    const sha = createHash('sha256').update(raw).digest('hex');
    return { bytes: raw.length, sha16: sha.slice(0, 16), details: `entries=${entries}` };
  });
}

async function checkRepoBadgeInfo(repo) {
  return runCheck('Repo', `/badge/${repo}.svg`, async () => {
    const res = await fetch(`${BASE}/badge/${repo}.svg`);
    const url = `${BASE}/${repo}?utm_source=github_action`;
    if (res.status === 404) {
      return { status: 'INFO', details: `UNATTESTED (HTTP 404) — [Atlas](${url})` };
    }
    if (!res.ok) {
      return { status: 'INFO', details: `HTTP ${res.status} — [Atlas](${url})` };
    }
    const bytes = (await res.arrayBuffer()).byteLength;
    return { status: 'INFO', bytes, details: `badge reachable — [View on Atlas](${url})` };
  });
}

function escapeCell(value) {
  return String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ');
}

function writeSummary(summaryFile, opts, failedCount) {
  if (!summaryFile) return;
  const lines = [
    `## Change Atlas Verification (\`v${VERIFIER_VERSION}\`)`,
    '',
    `- **Target:** \`${BASE}\``,
    ...(opts.repo ? [`- **Repository:** [\`${opts.repo}\`](${BASE}/${opts.repo}?utm_source=github_action)`] : []),
    `- **Checks:** \`${results.filter((r) => r.status === 'PASS').length}\` passed, \`${failedCount}\` failed, \`${results.filter((r) => r.status === 'INFO').length}\` info`,
    '',
    '| Group | Endpoint | Status | Bytes | SHA-256 | Details |',
    '|---|---|---|---:|---|---|',
    ...results.map((r) => {
      const icon = r.status === 'PASS' ? '✅ PASS' : r.status === 'INFO' ? 'ℹ️ INFO' : '❌ FAIL';
      return `| ${escapeCell(r.group)} | \`${escapeCell(r.target)}\` | ${icon} | ${r.bytes ?? '—'} | ${r.sha16 ? `\`${r.sha16}...\`` : '—'} | ${escapeCell(r.details)} |`;
    }),
    '',
    '> Zero-secret verification via `AIKitLLC/github-atlas@v1` (no `contents: write`, no API keys).',
    '',
  ];
  appendFileSync(summaryFile, lines.join('\n'), 'utf8');
}

async function main() {
  const major = Number(process.versions.node.split('.')[0]);
  if (Number.isNaN(major) || major < 20) {
    throw new Error(`Node.js >= 20 required (detected ${process.versions.node})`);
  }

  const opts = parseArgs(process.argv.slice(2));
  let failed = 0;

  try {
    if (opts.repo) {
      await checkRepoBadgeInfo(opts.repo);
    }

    if (opts.verifyMcp) {
      if (!(await checkMcpInitialize())) failed += 1;
      if (
        !(await checkJsonEndpoint('MCP', '/mcp/server.json', (data) => {
          if (!data?.name || !data?.version || !Array.isArray(data?.remotes)) {
            throw new Error('missing name/version/remotes');
          }
          return `name=${data.name} version=${data.version} proto=${data.protocolVersion ?? 'unspecified'}`;
        }))
      ) {
        failed += 1;
      }
    }

    if (opts.verifyCorpus) {
      if (
        !(await checkJsonEndpoint('Corpus', '/corpus/evidence-corpus-v1.json', (data, sha) => {
          const records = Array.isArray(data) ? data.length : (data.records?.length ?? 0);
          const match = sha === EXPECTED_CORPUS_SHA256 ? 'sha-match=yes' : 'sha-match=updated';
          return `records=${records} ${match}`;
        }))
      ) {
        failed += 1;
      }
      if (
        !(await checkJsonEndpoint('Corpus', '/corpus/ecosystem-matrix-v1.json', (data) => {
          const total = (data.categories ?? []).reduce(
            (sum, c) => sum + (c.entries?.length ?? c.repos?.length ?? 0),
            0
          );
          return `categories=${(data.categories ?? []).length} repos=${total}`;
        }))
      ) {
        failed += 1;
      }
      if (
        !(await checkJsonEndpoint('Corpus', '/corpus/packs-catalog.json', (data) => {
          return `packs=${Array.isArray(data) ? data.length : 0}`;
        }))
      ) {
        failed += 1;
      }
      if (
        !(await checkJsonEndpoint('Corpus', '/corpus/language-matrix-v1.json', (data, sha) => {
          const langs =
            data.primaryLanguages?.length ??
            data.primary_languages?.length ??
            data.languages?.length ??
            Object.keys(data.axes ?? {}).length;
          const match = sha === EXPECTED_LM_SHA256 ? 'sha-match=yes' : 'sha-match=updated';
          return `entries=${langs} ${match}`;
        }))
      ) {
        failed += 1;
      }
      if (
        !(await checkJsonEndpoint('Corpus', '/corpus/marketing-ux-ax-scorecard-v1.json', (data) => {
          if (!data?.schema) throw new Error('missing schema field');
          const score = data?.t1?.totalScore;
          return `schema=${data.schema} t1=${score !== undefined ? `${score}/100` : 'UNKNOWN'}`;
        }))
      ) {
        failed += 1;
      }
      if (!(await checkAtomFeed('/feed.xml'))) failed += 1;
    }

    if (opts.verifySbom) {
      const validateSbom = (data) => {
        if (data?.bomFormat !== 'CycloneDX') {
          throw new Error(`unexpected bomFormat=${data?.bomFormat ?? 'missing'}`);
        }
        const components = Array.isArray(data.components) ? data.components.length : 0;
        return `bomFormat=CycloneDX spec=${data.specVersion ?? 'unknown'} components=${components}`;
      };
      if (!(await checkJsonEndpoint('SBOM', '/corpus/sbom-cyclonedx-v1.json', validateSbom))) {
        failed += 1;
      }
      if (!(await checkJsonEndpoint('SBOM', '/.well-known/sbom', validateSbom))) {
        failed += 1;
      }
    }

    if (results.filter((r) => r.status !== 'INFO').length === 0) {
      throw new Error('No verification checks enabled');
    }
  } finally {
    writeSummary(opts.summaryFile, opts, failed);
  }

  if (failed > 0) {
    console.error(`FAILED (${failed} check${failed === 1 ? '' : 's'})`);
    process.exit(1);
  }
  console.log('ALL CHECKS PASSED');
}

main().catch((err) => {
  console.error(`FAIL: ${err.message}`);
  process.exit(1);
});
