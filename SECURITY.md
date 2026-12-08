# Security and Rule Accuracy Reporting

Open Arbor handles two distinct classes of reports: software security defects and inaccurate municipal tree rules.

## Reporting a Software Vulnerability

Open Arbor runs locally with zero runtime network dependencies, zero user accounts, and zero client PII persistence. If you find a security defect, such as prototype pollution, XSS in the static portal, path traversal in the CLI or MCP server, or accidental secret exposure:

1. Use GitHub Security Advisories at `https://github.com/Arboracle-Ecosystem/openarbor/security/advisories/new` for private disclosure rather than opening a public issue.
2. Include the affected file path, Node.js or browser version, and exact reproduction steps or a failing test fixture.
3. Expect an initial acknowledgment within 7 days.

## Reporting an Inaccurate Municipal Tree Rule or Formula

If a municipal DBH threshold, permit trigger, mitigation fee, or root-zone calculation disagrees with published city law or an arboricultural standard:

1. Open a GitHub issue at `https://github.com/Arboracle-Ecosystem/openarbor/issues` naming the city ID (for example `tx-austin` or `or-ashland`), the exact field in `data/ordinances/*.json`, the published code section, and a link to the primary municipal code text.
2. Never submit client names, street addresses, parcel numbers, phone numbers, or emails in any issue or pull request.
3. Confirmed discrepancies are updated in `data/ordinances/` with a primary code citation, or downgraded to `UNVERIFIED` until primary text verification completes.
