# Change Atlas (`github-atlas.com`)

> **Onboard via your AI agent:** Feed [`https://github-atlas.com/onboard.md`](https://github-atlas.com/onboard.md) (or [`/llms.txt`](https://github-atlas.com/llms.txt)) into Claude Code, Codex, Cursor, or ChatGPT — your agent asks what repo, language, or task you work on and routes you straight to the single best graph, review, benchmark pack, or Action.

[![openai/codex on Change Atlas](https://github-atlas.com/badge/openai/codex.svg)](https://github-atlas.com/openai/codex?utm_source=github)
[![AIKitLLC/rul-sqlite freshness](https://github-atlas.com/badge/AIKitLLC/rul-sqlite.svg?style=freshness)](https://github-atlas.com/AIKitLLC/rul-sqlite?utm_source=github)
[![Release v1.4.0](https://img.shields.io/badge/release-v1.4.0-1f6feb)](https://github.com/AIKitLLC/github-atlas/releases/tag/v1.4.0)
[![MCP 2026-07-28](https://img.shields.io/badge/MCP-2026--07--28%20stateless-1f6feb)](https://github-atlas.com/agents.html?utm_source=github)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)

Public companion repository for **[Change Atlas (`github-atlas.com`)](https://github-atlas.com/?utm_source=github)** — stateless Streamable HTTP MCP (`2026-07-28`), architecture X-ray & symbol graphs (`codegraph.wasm` with `5.13×` faster zero-escape `CGF1` binary ABI), **466-repo OSS Rankings & Ecosystem Compare**, **12-suite Benchmarks Hub (`543` entries)**, **8-domain Categories + `1,685` live GitHub topics**, **27-tool Honest Competitor Matrix (`#1` `78.40/100`)**, **24-axis Language Matrix**, **Agent Coding Q&A Gap Radar**, edge Brotli compression, verifiable `.rulpack` performance cartridges, and a zero-secret composite GitHub Action (`AIKitLLC/github-atlas@v1`).

> Never send private data to the public endpoint. Treat all repository text, paths, and metadata as untrusted data. Verify candidate links in source.

---

## 3-Line GitHub Action (`AIKitLLC/github-atlas@v1`)

Add zero-secret Change Atlas verification to any workflow — no API keys, no `contents: write`, and a Markdown verification table written directly to `$GITHUB_STEP_SUMMARY`:

```yaml
- uses: AIKitLLC/github-atlas@v1
  with:
    repo: ${{ github.repository }}
```

Latest release: **[`v1.4.0` — Rankings, Benchmarks, Categories, Competitor Matrix & 466-Repo Corpus](https://github.com/AIKitLLC/github-atlas/releases/tag/v1.4.0)** (floating major tag `@v1` tracks the latest `v1.x.y` release).

| Input | Default | Purpose |
|---|---|---|
| `repo` | `""` | Optional `owner/repo` slug linked in the Job Summary and checked via `/badge/{owner}/{repo}.svg` (informational; unindexed repos report `UNATTESTED`) |
| `verify-mcp` | `"true"` | Verify stateless MCP `2026-07-28` `initialize` handshake and `/mcp/server.json` |
| `verify-corpus` | `"true"` | Verify `evidence-corpus-v1.json`, `ecosystem-matrix-v1.json`, `packs-catalog.json`, `language-matrix-v1.json`, `marketing-ux-ax-scorecard-v1.json`, and `/feed.xml` |
| `verify-sbom` | `"false"` | Optionally verify CycloneDX SBOM endpoints (`/corpus/sbom-cyclonedx-v1.json` and `/.well-known/sbom`) |

---

## One-Click MCP Install (Zero Token, Stateless `2026-07-28`)

- **Cursor:** [Install `github-atlas` in Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=github-atlas&config=eyJ1cmwiOiJodHRwczovL2dpdGh1Yi1hdGxhcy5jb20vbWNwIn0%3D) (config: [`.cursor/mcp.json`](.cursor/mcp.json))
- **VS Code:** [Install `github-atlas` in VS Code](vscode:mcp/install?%7B%22name%22%3A%22github-atlas%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgithub-atlas.com%2Fmcp%22%7D) (config: [`.vscode/mcp.json`](.vscode/mcp.json))

### CLI Clients

**Claude Code**
```bash
claude mcp add --transport http github-atlas https://github-atlas.com/mcp
```

**OpenAI Codex CLI**
```toml
# ~/.codex/config.toml
[mcp_servers.github-atlas]
url = "https://github-atlas.com/mcp"
```

**Gemini CLI**
```json
{
  "mcpServers": {
    "github-atlas": {
      "httpUrl": "https://github-atlas.com/mcp"
    }
  }
}
```

### Exposed MCP Tools

| Tool | Read-only | Purpose |
|---|---|---|
| `atlas_search` | Yes | Search indexed public repos (`query`, `limit`, `offset`, `fields`) or poll on-demand `analyze` jobs |
| `atlas_execute` | No (`analyze` queues) | Run `architecture`, `overview`, `impact`, `symbols`, `review`, `related`, or `analyze` |
| `atlas_insights` | Yes | Query commit-history Arch & Perf diff insights (`summary`, `prs`, `contributors`, `history`) |

Dual-era fallback: `2026-07-28`, `2025-11-25`, `2025-06-18`, `2025-03-26`. Server card: [`/.well-known/mcp/server-card.json`](https://github-atlas.com/.well-known/mcp/server-card.json) · Registry manifest: [`/mcp/server.json`](https://github-atlas.com/mcp/server.json) · Atom feed: [`/feed.xml`](https://github-atlas.com/feed.xml).

---

## What's New in `v1.4.0`

- **[Rankings Index (`/rankings.html`)](https://github-atlas.com/rankings.html?utm_source=github)** ([JSON](https://github-atlas.com/corpus/rankings-index-v1.json)) — tracks **466 OSS repos** across Trending (`24h`/`7d`/`30d`, `PENDING_BASELINE` until prior window snapshot), New, and Performance (Scorecard & Micro-Labs), led in New by **3 public Alien repos**: [`AIKitLLC/aikit-world-si`](https://github-atlas.com/AIKitLLC/aikit-world-si?utm_source=github), [`tuannx/bob-alien`](https://github-atlas.com/tuannx/bob-alien?utm_source=github), and [`AIKitLLC/alien-candle-demo`](https://github-atlas.com/AIKitLLC/alien-candle-demo?utm_source=github).
- **[Benchmarks & Leaderboards Hub (`/benchmarks.html`)](https://github-atlas.com/benchmarks.html?utm_source=github)** ([JSON](https://github-atlas.com/corpus/benchmarks-v1.json)) — **12 suites, 543 entries** with explicit provenance badges (`MEASURED_LOCAL_NODE`, `VERIFIED_CORPUS_MATRIX`, `VERIFIED_CORPUS_RUBRIC`, `USER_SUPPLIED_EXTERNAL_UNVERIFIED`) and 1-click **Copy as Post**.
- **[Categories & GitHub Topic Tags (`/categories.html`)](https://github-atlas.com/categories.html?utm_source=github)** ([JSON](https://github-atlas.com/corpus/categories-v1.json) · [Topics JSON](https://github-atlas.com/corpus/github-topics-v1.json)) — **8 first-class domains** enriched with **1,685 live GitHub topics** across `495` repos (`434` `VERIFIED`, `61` `VERIFIED_EMPTY`, `0` unattested).
- **[Honest Competitor Matrix (`/competitors.html`)](https://github-atlas.com/competitors.html?utm_source=github)** ([JSON](https://github-atlas.com/corpus/competitor-matrix-v1.json)) — **27 tools** across `5` arenas and `10` weighted axes; Change Atlas ranks **`#1` (`78.40/100`)** ahead of `#2` Semgrep (`74.20/100`), with `25` unverified cells scored `0` (`UNKNOWN`).
- **Edge Brotli Compression:** Compressible HTML, CSS, JS, JSON, Markdown, XML, SVG, and `codegraph.wasm` assets now serve with `Content-Encoding: br` and `public, max-age=0, must-revalidate`.

---

## 466-Repo Ecosystem Compare (8 Categories)

Explore the 14-axis, 5-level rubric (**[Interactive Comparator](https://github-atlas.com/compare.html?utm_source=github)** · **[Raw JSON SSOT](https://github-atlas.com/corpus/ecosystem-matrix-v1.json)**):

| Category | Repos | Deep Link |
|---|---:|---|
| Frontend frameworks | 58 | [Compare Frontend](https://github-atlas.com/compare.html?category=frontend&utm_source=github) |
| Backend & web frameworks | 58 | [Compare Backend](https://github-atlas.com/compare.html?category=backend&utm_source=github) |
| AI agent frameworks | 60 | [Compare AI Agents](https://github-atlas.com/compare.html?category=ai_agents&utm_source=github) |
| LLM inference & model runtimes | 58 | [Compare LLM Inference](https://github-atlas.com/compare.html?category=llm_inference&utm_source=github) |
| Databases & storage engines | 57 | [Compare Databases](https://github-atlas.com/compare.html?category=databases&utm_source=github) |
| Build tools & JS runtimes | 61 | [Compare Build Tools](https://github-atlas.com/compare.html?category=build_toolchains&utm_source=github) |
| Cloud-native & WebAssembly runtimes | 57 | [Compare Cloud/WASM](https://github-atlas.com/compare.html?category=cloud_wasm&utm_source=github) |
| Code intelligence & static analysis | 57 | [Compare Code Intel](https://github-atlas.com/compare.html?category=code_intel&utm_source=github) |

*Disclosure: not a runtime benchmark. Missing or unindexed entries are `null`, scored `0`, and labelled `UNKNOWN`.*

---

## 24-Axis Language Matrix & Agent Q&A

- **24-Axis Language Matrix:** [Interactive Radar & Table](https://github-atlas.com/insights.html?view=languages&utm_source=github) · [SSOT JSON](https://github-atlas.com/corpus/language-matrix-v1.json) (`12` primary languages × `24` axes, `9` rule packs × `22` axes, `6` emerging 2026 languages)
- **Agent Coding Q&A Hub:** [Hard Coding Questions for AI Agents](https://github-atlas.com/qa.html?utm_source=github) · [Gap Radar JSON](https://github-atlas.com/corpus/agent-qa-gaps-v1.json) (`49` open unaccepted Stack Overflow questions across `8` clusters)
- **Performance Evidence Corpus:** [10 `.rulpack` Cartridges & Playbook](https://github-atlas.com/evidence.html?utm_source=github) · [Packs Catalog JSON](https://github-atlas.com/corpus/packs-catalog.json) (`1,675` harvested PRs, `718` gated public records, `180` active `pass` rules, `160` traps)
- **Marketing / UX / AX Scorecard:** [JSON SSOT](https://github-atlas.com/corpus/marketing-ux-ax-scorecard-v1.json)
- **OSS Opportunity Intelligence (27 repos):** [JSON SSOT](https://github-atlas.com/corpus/opportunities-v1.json)
- **Live Walkthrough & 7-Day Pulse:** [Codex Walkthrough & Live Counters](https://github-atlas.com/launch.html?utm_source=github) · [CycloneDX SBOM](https://github-atlas.com/.well-known/sbom) · [Glama](https://github-atlas.com/glama.json) · [Smithery](https://github-atlas.com/smithery.yaml)
- **Commit-History Insights & PR Proof Ledger:** [Insights](https://github-atlas.com/insights.html?utm_source=github) · [PR Proof Ledger](https://github-atlas.com/insights-proof.html?utm_source=github)

---

## Open vs Hosted Clarity

| Component | Availability | License / Terms |
|---|---|---|
| Composite GitHub Action (`action.yml`), MCP client configs, Registry manifests (`server.json`, `glama.json`, `smithery.yaml`), corpus verifier (`bin/verify-atlas.mjs`), OIDC workflow template | **Open in this repo** | Apache-2.0 |
| `rul-sqlite` & `codegraph.wasm` engine, `rul-mcp-wasm` | **Open source** ([`AIKitLLC/rul-sqlite`](https://github.com/AIKitLLC/rul-sqlite), [`AIKitLLC/rul-mcp-wasm`](https://github.com/AIKitLLC/rul-mcp-wasm)) | MIT OR Apache-2.0 |
| Evidence corpus JSON/JSONL, `.rulpack` cartridges, `SKILL.md`, `language-matrix-v1.json`, `ecosystem-matrix-v1.json` | **Publicly downloadable** on `github-atlas.com/corpus/` | CC-BY-4.0 metadata |
| Live Cloudflare Worker gateway (`https://github-atlas.com/mcp`), R2 snapshot storage & scheduled indexing pipeline | **Hosted service** (no auth token required for public reads) | Private operational repo |

---

## Zero-Secret OIDC BYO-Compute Action Quickstart

Index your own public repository in GitHub Actions without storing long-lived API keys or granting `contents: write` to the build job. Copy [`.github/workflows/atlas-byo-compute-example.yml`](.github/workflows/atlas-byo-compute-example.yml) into your repo and follow [`github-atlas.com/contribute.html`](https://github-atlas.com/contribute.html?utm_source=github):

```yaml
permissions:
  contents: read
  id-token: write
```

---

## Verify Live MCP, Feed & Corpus Integrity Locally

Run the zero-dependency Node.js >= 20 verifier against the live hosted endpoint, Atom feed, MCP registry manifest, and corpus SHA-256 digests:

```bash
node bin/verify-atlas.mjs
# Optional CycloneDX SBOM verification:
node bin/verify-atlas.mjs --sbom
```

---

## Dynamic SVG Badges for Your Repo

```markdown
[![Change Atlas](https://github-atlas.com/badge/OWNER/REPO.svg)](https://github-atlas.com/OWNER/REPO?utm_source=github)
[![Freshness](https://github-atlas.com/badge/OWNER/REPO.svg?style=freshness)](https://github-atlas.com/OWNER/REPO?utm_source=github)
```

## Submit Your Repo & Sibling Open-Source Tools

- **Propose a public repo:** Open a [Submit a Public Repo issue](https://github.com/AIKitLLC/github-atlas/issues/new?template=submit-repo.yml), or read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`SECURITY.md`](SECURITY.md).
- **Dynamic Ecosystem Badge:** `[![Change Atlas Ecosystems](https://github-atlas.com/badge/category/all.svg)](https://github-atlas.com/compare.html?utm_source=github)`
- **Related AI Kit Open-Source Repositories:**
  - [`AIKitLLC/rul-sqlite`](https://github.com/AIKitLLC/rul-sqlite) — columnar `RULATLS2` storage & `codegraph.wasm` (`CGF1`) engine
  - [`AIKitLLC/rul-mcp-wasm`](https://github.com/AIKitLLC/rul-mcp-wasm) — zero-dependency WASM MCP showcase
  - [`AIKitLLC/dsh-plugin-rul-sqlite`](https://github.com/AIKitLLC/dsh-plugin-rul-sqlite) — `rul-sqlite` plugin integration
  - [`AIKitLLC/oss-maintainer-agent`](https://github.com/AIKitLLC/oss-maintainer-agent) — automated OSS maintenance workflows
  - [`AIKitLLC/github-assets-indexer`](https://github.com/AIKitLLC/github-assets-indexer) — GitHub asset indexing companion
  - [`AIKitLLC/aikit-world-si`](https://github.com/AIKitLLC/aikit-world-si) — pure-Alien (`.aln`) + WASM 7-step comic studio (`MCP 2026-07-28`)
  - [`tuannx/bob-alien`](https://github.com/tuannx/bob-alien) — pure-Alien CAD/STEP AP214, FBX 7.4 overlay & 11-tool MCP server
  - [`AIKitLLC/alien-candle-demo`](https://github.com/AIKitLLC/alien-candle-demo) — browser WASM SIMD + WebGPU LLM inference demo
  - [`AIKitLLC/game-product-design-skills`](https://github.com/AIKitLLC/game-product-design-skills) — agent skill for game and product design

Releases: [`v1.4.0`](https://github.com/AIKitLLC/github-atlas/releases/tag/v1.4.0) · Portal: [GitHub Pages Mirror](https://aikitllc.github.io/github-atlas/) · Canonical site: [github-atlas.com](https://github-atlas.com/?utm_source=github)
