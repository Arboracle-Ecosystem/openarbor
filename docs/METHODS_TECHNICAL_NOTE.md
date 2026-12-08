# Open Arbor Methods Technical Note (`v2.2.0`)

**Canonical Repository:** `https://github.com/Arboracle-Ecosystem/openarbor`
**Live Instrument:** `https://openarbor.org`
**Code License:** `AGPL-3.0-only` | **Schemas & Municipal Datasets:** `CC0-1.0` | **Specification Prose:** `CC BY-SA 4.0`

## Abstract

Open Arbor is a zero-dependency, offline-first computational engine, static web portal, `CC0-1.0` municipal ordinance commons, and `stdio` Model Context Protocol (`MCP`) server for tree preservation determinations, root-zone geometry (`CRZ`, `TPZ`, `SRZ`), and practitioner documentation. Rather than mixing municipal law with speculative financial valuations, Open Arbor enforces three independently versioned epistemic layers, verifies bit-for-bit parity between Node.js CLI outputs and the browser bundle, quotes primary municipal code verbatim alongside SHA-256 snapshot hashes, and defines explicit empirical kill criteria tied to an anonymized 10-consultation field cohort.

## 1. Three-Layer Epistemic Separation

Open Arbor separates all outputs into three strictly isolated layers governed by [docs/LAYERS.md](./LAYERS.md):

| Layer | Version | Scope | Epistemic Rule |
| :--- | :--- | :--- | :--- |
| **Layer 1: Determination** | `determination-v1.0.0` | `CRZ`, `TPZ`, `SRZ` (`ANSI A300` Part 5, `AS 4970-2009`, `BS 5837:2012`), Mattheck `t/R >= 0.30` shell safety, municipal thresholds & mitigation | Deterministic statutory and engineering outputs. Uncodified rules stay flagged as `UNVERIFIED`. |
| **Layer 2: Valuation Models** | `valuation-models-v0.3.0` | `CTLA` 10th Edition Trunk Formula, `holobiont_200yr_biological_equity_usd`, Nowak/Cairns/Xiao/McPherson ecosystem services, White `FCIN12` age, NRCS vadose soil sponge | Named appraisal formulas and uncalibrated ecological hypotheses kept visually subordinate behind Layer 1. |
| **Layer 3: Practice Economics** | `practice-economics-v0.2.0` | Phased 3-stage triage (`STAGE_1_COLLAR_AND_STABILITY_TRIAGE` through `Stage 3`), 5-year crew billing vs. removal comparison | Regional market model subject to empirical crew pricing and retention kill criteria. |

Instrument-honesty rules prohibit treating visual estimates as internal decay measurements: when `internal_decay_method` is `visual_only_unmeasured`, `measured_t_over_r` MUST be `null` (only `resistograph` or `sonic_tomography` readings yield a numeric `t/R`).

## 2. Deterministic Verification and Parity Methodology

Every mathematical calculation and statutory determination runs with zero network calls and is tested at build time across five executable runners and a schema validator:

1. **Core Engine (`tests/verify_openarbor.mjs`):** `12` executable verification groups covering root-zone geometry, Texas and Oregon ordinance rules, `CTLA` vs. holobiont separation, `RAP_v2` structural linting, and 6-slot `LEO-RAP` narrative fidelity.
2. **Documentation Integrity (`tests/verify_docs.mjs`):** `6` verification groups enforcing manifest completeness, dead-link rejection, offline asset zero-egress compliance, and service worker pre-caching.
3. **Soil Function Provenance (`tests/verify_soil_function.mjs`):** `4` verification groups verifying NRCS vadose retention physics, dated soil measurement provenance, and prototype-pollution rejection.
4. **Unified MCP Server (`tests/verify_mcp.mjs`):** `11` JSON-RPC 2.0 subprocess groups verifying `openarbor_consult`, 8 specialist tools, `lookup_ordinance` provenance payloads, and PII bounds.
5. **Web Deliverable Gates (`tests/verify_masterwork_100x.mjs`):** `9` verification gates (`D1` through `D9`), including exact dynamic parity against the live rendered `/methods/` ledger (`36 / 36` combined pass groups from the 4 core/soil/MCP/masterwork runners).
6. **CLI-to-Browser Parity (`deploy/verify-parity.mjs`):** `4` bioregional reference cases (`tx-austin`, `tx-georgetown`, `tx-liberty-hill`, `or-ashland`) compared across `21` output metrics (`84 / 84` bit-for-bit equality assertions between `bin/openarbor-rap.mjs` and `out/openarbor-bundle.js`).
7. **Municipal Ordinance Validation (`scripts/validate-ordinance.mjs`):** `8` schema-valid `CC0-1.0` records (`6` `Full_Rule_Record`: Austin, Georgetown, Liberty Hill, Cedar Park, Round Rock, Ashland; `2` `Threshold_And_Fee_Record`: Medford, Grants Pass), yielding `128` total falsifiable build checks (`36 + 8 + 84`).

## 3. Statutory Provenance, Expiry, Peer Review, and Errata

Each municipality carries a `provenance` block (`last_verified`, `review_window_days: 365`, `source_retrieved`, `source_snapshot_sha256`, `verification_method`, and `reviewer`) paired with `rules[]` containing verbatim `quoted_text` and exact `section` strings. Per-city verification sheets under `data/ordinances/verification/` archive the retrieved source URLs and SHA-256 digests. When `last_verified` exceeds `review_window_days`, `inspectMunicipalityProvenance()` surfaces `Citation review overdue`.

Independent peer verification supports `named`, `role_only`, and `anonymous_verified` attribution modes under [docs/PEER_REVIEW_PROTOCOL.md](./PEER_REVIEW_PROTOCOL.md). All rule revisions, downgrades, and citation repairs are published chronologically in the public errata log ([data/ordinances/CORRECTIONS.md](../data/ordinances/CORRECTIONS.md)) and rendered on `/corrections/`.

## 4. Longitudinal Field Cohort Protocol (`RAP_Field_Observation_v1`)

To evaluate adoption and physiological outcomes empirically without exposing homeowner PII, practicing arborists record baseline and follow-up tree metrics locally on their own devices (`openarbor-rap observe` or `/demo/`). Records remain private on device unless explicitly exported as anonymized `.jsonl` cohorts and validated by `npm run check:cohort` against `schemas/rap_field_observation.schema.json`:

- Exact property locations are coarsened to `XXXXXX00+` (`~1.1 km` Open Location Code watershed grid cells).
- Forbidden PII property names, emails, phones, and street addresses trigger deterministic rejection (`FORBIDDEN_PII_KEYS`, `assertZeroClientPii`).
- Negative outcomes (canopy decline, mortality, removal) and positive outcomes (`twig_extension_cm`, `infiltration_mm_hr`, `survival_status`) are tracked together against `H-RAP-1` through `H-RAP-3` in [docs/16_RAP_AND_RAPPER_ARCHITECTURE.md](./16_RAP_AND_RAPPER_ARCHITECTURE.md).
- Current published cohort baseline: `N = 0 / 10` consultations (`UNCALIBRATED`). Layer 2 and Layer 3 calibration claims are withheld until `N >= 10` validated consultations complete.

## 5. Offline-Verifiable `RAPPER` Credentials

Practitioner Open Badges 3.0 credentials (`schemas/rap_openbadge_v3.schema.json`) carry standard Ed25519 signatures over canonical JSON (`openarbor-rap sign-badge`, `openarbor-rap verify-badge`). The public multikey `z6Mkrr1Xi3zciv25GcB6jhCTHfsVeFoXf45q6EEDuUf9qMKC` is published at `https://openarbor.org/.well-known/did.json` (`did:web:openarbor.org#key-2026-01`) alongside static revocation status at `https://openarbor.org/credentials/revocation-list.json`, while the signing private key stays offline outside git and Cloud Run.

## 6. Release Citation

Citation metadata is maintained in [CITATION.cff](../CITATION.cff), [codemeta.json](../codemeta.json), and `.zenodo.json` so tagged releases on GitHub archive cleanly to Zenodo for persistent DOI assignment. No pre-release DOI is claimed prior to tagging and archival confirmation.
