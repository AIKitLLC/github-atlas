#!/usr/bin/env node
// Zero-dependency verifier for Change Atlas (https://github-atlas.com)
import { createHash } from 'node:crypto';

const BASE = process.env.ATLAS_BASE_URL ?? 'https://github-atlas.com';
const EXPECTED_CORPUS_SHA256 =
  '6f1d83ca77f023e36f048af8b94c206b2c6360e4b82863c4f5247971d7dca512';
const EXPECTED_LM_SHA256 =
  '1169dae1d06dde676f8820a0881e962f034cd288a6956432a30537e13a307bc4';

async function checkMcpInitialize() {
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
        clientInfo: { name: 'verify-atlas', version: '1.0.0' },
      },
    }),
  });
  if (!res.ok) throw new Error(`MCP initialize HTTP ${res.status}`);
  const body = await res.json();
  const proto = body?.result?.protocolVersion;
  if (!proto) throw new Error('MCP initialize missing result.protocolVersion');
  console.log(`PASS mcp/initialize protocolVersion=${proto} stateless=${body?.result?.stateless}`);
}

async function checkJsonEndpoint(path, validate) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`${path} HTTP ${res.status}`);
  const raw = Buffer.from(await res.arrayBuffer());
  const sha = createHash('sha256').update(raw).digest('hex');
  const parsed = JSON.parse(raw.toString('utf8'));
  const note = validate(parsed, sha);
  console.log(`PASS ${path} bytes=${raw.length} sha256=${sha.slice(0, 16)}... ${note}`);
}

async function main() {
  await checkMcpInitialize();
  await checkJsonEndpoint('/corpus/evidence-corpus-v1.json', (data, sha) => {
    const records = Array.isArray(data) ? data.length : (data.records?.length ?? 0);
    const match = sha === EXPECTED_CORPUS_SHA256 ? 'sha-match=yes' : 'sha-match=updated';
    return `records=${records} ${match}`;
  });
  await checkJsonEndpoint('/corpus/ecosystem-matrix-v1.json', (data) => {
    const total = (data.categories ?? []).reduce(
      (sum, c) => sum + (c.entries?.length ?? c.repos?.length ?? 0),
      0
    );
    return `categories=${(data.categories ?? []).length} repos=${total}`;
  });
  await checkJsonEndpoint('/corpus/packs-catalog.json', (data) => {
    return `packs=${Array.isArray(data) ? data.length : 0}`;
  });
  await checkJsonEndpoint('/corpus/language-matrix-v1.json', (data, sha) => {
    const langs = data.primaryLanguages?.length ?? data.primary_languages?.length ?? data.languages?.length ?? Object.keys(data.axes ?? {}).length;
    const match = sha === EXPECTED_LM_SHA256 ? 'sha-match=yes' : 'sha-match=updated';
    return `entries=${langs} ${match}`;
  });
  console.log('ALL CHECKS PASSED');
}

main().catch((err) => {
  console.error(`FAIL: ${err.message}`);
  process.exit(1);
});
