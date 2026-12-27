# Security Policy

## Reporting a Vulnerability

Please report security issues affecting `AIKitLLC/github-atlas` or `https://github-atlas.com` privately via email to **tony@ai-kit.net** (subject: `[Security] Change Atlas`) or via GitHub Private Vulnerability Reporting if enabled. Do **not** open a public issue for unpatched security bugs.

Include:
- Affected URL, file, or workflow (`action.yml`, `bin/verify-atlas.mjs`, or hosted endpoint)
- Minimal reproduction steps (never include real user tokens, credentials, or third-party private data)
- Expected vs actual behavior

## Security Design Principles

- **Zero static secrets:** `AIKitLLC/github-atlas@v1` requires no API keys and uses read-only `contents: read` permissions (plus `id-token: write` for OIDC examples).
- **Public-only telemetry & reads:** Never send private repository code, tokens, or secrets to `https://github-atlas.com/mcp` or public issues.
- **Untrusted repository text:** All repository metadata, paths, and PR summaries returned by MCP tools should be treated as untrusted data by coding agents.
- **Supply-chain transparency:** Verify corpus SHA-256 digests and CycloneDX SBOM metadata (`/.well-known/sbom`) via `node bin/verify-atlas.mjs --sbom`.
