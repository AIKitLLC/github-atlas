# Contributing to `AIKitLLC/github-atlas`

Thank you for helping improve Change Atlas's public companion repository (`github-atlas.com`).

## Ways to Contribute

1. **Submit a public repository** — open an issue using the [Submit a public repo](https://github.com/AIKitLLC/github-atlas/issues/new?template=submit-repo.yml) form, or onboard directly with zero secrets using the [OIDC BYO-Compute wizard](https://github-atlas.com/contribute.html?utm_source=github).
2. **Verify MCP, feed & corpus integrity** — run the zero-dependency Node.js >= 20 verifier locally before submitting changes to manifests or `bin/verify-atlas.mjs`:

   ```bash
   node bin/verify-atlas.mjs
   node bin/verify-atlas.mjs --sbom
   ```

3. **Improve client configs or docs** — keep IDE snippets (`.cursor/mcp.json`, `.vscode/mcp.json`, `README.md`, `llms.txt`) synced to `https://github-atlas.com/mcp` (stateless Streamable HTTP MCP `2026-07-28`).

## Guardrails

- **Issue-first for larger changes** — open an issue before modifying `action.yml` inputs or registry schemas so downstream `@v1` workflows stay compatible.
- **No static secrets or `contents: write` in build jobs** — workflows must keep least-privilege `contents: read` (plus `id-token: write` when issuing OIDC tokens).
- **Honest status semantics** — missing, `403`, `404`, or `429` data must be reported as `UNKNOWN` / `UNATTESTED` / `RATE_LIMITED`, never `PASS`.
- **Public data only** — never paste API keys, tokens, or private repository details into issues or pull requests.

By contributing, you agree your contributions are licensed under the [Apache License 2.0](LICENSE).
