# Tools directory

Every executable surface in the repository, what it does, and when to use it. If a row has no page yet, the README section it links to is the current documentation.

## Command line

| Tool | What it does | When to use it |
| --- | --- | --- |
| `bin/openarbor-rap.mjs` | Compiles a RAP-Spec v2.0 assessment into a report, a counter notice, an economics payload, a field observation cohort record, or an Ed25519 signed attestation | Any time an assessment or credential leaves the file system. Eight subcommands: `compile`, `counter-notice`, `economics`, `attest`, `observe`, `sign-badge`, `verify-badge`, `pubkey-multibase` |
| `bin/openarbor-mcp.mjs` | Launches the zero-key local stdio JSON-RPC 2.0 MCP server (`openarbor_consult` plus 8 specialist tools) | Connecting Claude Code, Codex, Hermes, or Cursor to Open Arbor |
| `scripts/validate-ordinance.mjs` | Validates every municipal record against the JSON Schema and reports its tier | Before contributing a record, and in CI on every change to `data/ordinances/` |

## Core engines

| Module | What it does | When to use it |
| --- | --- | --- |
| `src/core/rootZone.js` | CRZ, inner and quarter zones, TPZ under US 1:1, US 1:1.5, AS 4970, and BS 5837, SRZ from the Mattheck windthrow equation, multi-stem aggregation, and spatial union across GPS points | Sizing protection areas, pricing air-tilling or mulch volumes, and checking a plan against a code |
| `src/core/ordinanceEngine.js` | Reads a municipal record and evaluates each stem: protected, heritage, excepted, permit triggers, mitigation ledger | Deciding permit exposure before a design is fixed |
| `src/core/ecosystemBenefits.js` | Nowak allometrics, Xiao hydrology, pollutant removal, shade energy savings, compensatory value, and GeoJSON export | Valuation, grant applications, and council reports |
| `src/core/soilFunction.js` | Validates soil provenance and estimates vadose sponge function against NRCS parameters | When soil disturbance or compaction is the question rather than canopy |
| `src/core/rapEngine.js` | RAP-Spec v2.0 five-domain diagnostics, Mattheck t/R biomechanics, dual valuation, economics, and the CLI compilers | Structural risk calls and evidentiary reports |
| `src/core/leoRapEngine.js` | LEO-RAP Profile 01 six-slot compiler, three-stage phased triage, oracle verification, and handoff briefs | Municipal or legal review where the assessment has to survive challenge |
| `src/core/ordinanceProvenance.js` | Per-record citation expiry, optional reviewer attribution formatting, privacy checks, and quoted statutory rule validation | Checking ordinance staleness and surfacing primary citations and attribution modes |
| `src/core/badgeSignature.js` | Zero-dependency Node Ed25519 `eddsa-jcs-2022` signing, offline `did:web` multikey resolution, and revocation verification | Signing and verifying Open Badges 3.0 credentials offline via `openarbor-rap` |
| `src/core/fieldObservationLog.js` | Local-first zero-PII observation log (`RAP_Field_Observation_v1`), Plus Code watershed coarsening, and JSONL cohort export | Logging longitudinal field survival and infiltration outcomes without client PII |

## Verification suites

| Suite | What it proves |
| --- | --- |
| `tests/verify_openarbor.mjs` | Twelve PASS groups across root zones, ordinances, provenance gates, ecosystem values, schemas, PII-stripped observation logs, CLI `observe` cohorts, and offline Ed25519 `RAPPER` credentials |
| `tests/verify_docs.mjs` | Manifest completeness, internal and relative link integrity, sidebar order, zero external assets, and `/docs/` navigation reachability across all portal routes |
| `tests/verify_soil_function.mjs` | Soil provenance and GeoJSON backward parity |
| `tests/verify_mcp.mjs` | Eleven PASS groups across subprocess MCP JSON-RPC round trips and Steward Agent Pack checks |
| `tests/verify_masterwork_100x.mjs` | Live build, permalinks, offline service worker, D1 to D9 gates, and the LEO-RAP surface |

## Build and serving

| Tool | What it does | When to use it |
| --- | --- | --- |
| `web/build.mjs` | Builds the static field portal into `out/`, including routes for `/demo/`, `/boundary/`, `/cases/`, `/methods/`, `/ordinances/`, `/tools/`, `/mcp/`, and `/spec/` | Before publishing, and in CI |
| `web/build-docs.mjs` | Renders `docs/manifest.json` Markdown pages into `out/docs/` with zero runtime dependencies | After `npm run build:web`, before publishing |
| `deploy/verify-parity.mjs` | Compares the CLI bundle against the browser bundle and fails on drift | Before a release, so the portal and the CLI cannot disagree |

## Data

| Path | What it holds |
| --- | --- |
| `data/ordinances/central_texas_ordinances.json` | Five verified municipal records: Austin, Georgetown, Liberty Hill, Cedar Park, Round Rock |
| `data/ordinances/rogue_valley_oregon_ordinances.json` | Three verified municipal records: Ashland, Medford, Grants Pass |
| `schemas/municipal-ordinance.schema.json` | The contract a contributed city record must satisfy |
| `schemas/rap_assessment.schema.json` | RAP-Spec v2.0 payload schema |
| `schemas/rap_field_observation.schema.json` | Zero-PII longitudinal field observation cohort schema |
| `schemas/rap_openbadge_v3.schema.json` | Open Badges 3.0 practitioner attestation schema (`RAPPER`) |
| `examples/ashland_oregon_white_oak_rap_v2.json` | A complete, schema-valid reference assessment: 105 cm Quercus garryana |

## Verified today

```
  npm test                    twelve PASS groups + docs suite, exit 0
  npm run validate:ordinances 8 records valid, 6 Full_Rule_Record, 2 Threshold_And_Fee_Record
  compile on the example      exit 0, report with a SHA-256 digest and a passing
                              evidentiary linter
```
