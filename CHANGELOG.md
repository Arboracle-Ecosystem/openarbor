# Changelog

All notable changes to Open Arbor are recorded here with commit references from the repository history.

## Unreleased

- Purged 22 internal directive, agent runtime, and legacy strategy files from git history using `git-filter-repo`.
- Added three-layer public repository hygiene checks (`scripts/check-public-hygiene.mjs`, `.githooks/pre-commit`, and `.github/workflows/verify.yml`).
- Added `CITATION.cff`, `codemeta.json`, `.zenodo.json`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `GOVERNANCE.md`, and `CHANGELOG.md`.
- Updated `docs/LAYERS.md` header status to reflect shipped Layer 1, 2, and 3 epistemic separation.

## v2.2.0 (2026-11-12 to 2026-12-03)

- `7073757` (2026-12-03): Fix `.gitignore` negations and add `.gcloudignore` for Cloud Build.
- `dc23c17` (2026-12-03): Redesign the root page for complexity on demand (`#oa-determination-instrument`, visible `#oa-source-line`, plain answer rows, closed `Show the source` and architecture disclosures), ship `/boundary/`, and restore the public `/docs/` build.
- `9088383` (2026-11-18): Remove personal identifiers from public files.
- `42b6749` (2026-11-16): Integrate static `/docs/` site build (`web/build-docs.mjs`) and verification suite (`tests/verify_docs.mjs`).
- `f66727e` (2026-11-14): Release `v2.2.0` with readable handoff URLs, repository and license links, and catalog cleanup.
- `3ec52f2` (2026-11-13): Unify `openarbor-mcp v2.2.0` with `openarbor_consult`, harness connectors, and Steward Agent Pack.
- `a8c7cfc` (2026-11-12): Cut over to Regenerative Arboriculture Protocol (`RAP`, `RAPPER`), de-fang arborist handoff messages, and add local-first zero-PII field observation log (`src/core/fieldObservationLog.js`).
- `1014a7c` (2026-11-12): Establish `AGPL-3.0-only` code and `CC0-1.0` schema/data licensing split and three-layer separation (`docs/LAYERS.md`).

## v2.1.0 (2026-11-12)

- `f6b6ddc` (2026-11-12): Add Living Tree Lens, progressive disclosure panels, `LEO-RAP` narrative verifier, soil sponge module, and arborist handoff dialog.

## v2.0.0 (2026-10-13 to 2026-11-01)

- `6044842` (2026-10-31): Launch multi-route static portal (`/demo/`, `/tools/`, `/ordinances/`, `/mcp/`, `/spec/`) and Cloud Run deployment config.
- `892e972` (2026-10-28): Add CLI-to-browser parity proof (`deploy/verify-parity.mjs`).
- `ac0abce` (2026-10-23): Add stdio MCP server (`server/mcp/openarbor-mcp.mjs`), municipal ordinance validator (`scripts/validate-ordinance.mjs`), and npm package exports.
- `6492e02` (2026-10-23): Elevate specification to `v2.0` and add Southern Oregon ordinances (Ashland, Medford, Grants Pass).
- `b967cae` (2026-10-13): Refactor core root-zone, municipal ordinance, and allometric engines into zero-dependency ESM modules.

## Foundation (2026-04-01)

- `b57aa66` (2026-04-01): Initial public repository README.
