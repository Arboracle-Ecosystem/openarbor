# Open Arbor Governance

This document describes project stewardship, open licensing boundaries, municipal rule verification rules, and practitioner credential signing governance for Open Arbor.

## 1. Maintainer and Open Licensing Split

- **Project Steward:** George Steward (`ISA Certified Arborist TX-362025A`), canonical repository `https://github.com/Arboracle-Ecosystem/openarbor`.
- **Code and Web Layer (`src/`, `bin/`, `web/`, `server/`):** `AGPL-3.0-only` ([LICENSE](./LICENSE)).
- **Schemas and Datasets (`schemas/`, `data/`):** `CC0-1.0` public domain ([LICENSE-DATA](./LICENSE-DATA), [NOTICE](./NOTICE)).
- **Practice Specifications (`docs/`):** `CC BY-SA 4.0`.

## 2. Municipal Rule Verification and Two-Person Review Policy

Municipal tree codes under `data/ordinances/*.json` govern Layer 1 (`determination-v1.0.0`) legal outputs and carry strict provenance requirements:

1. **No Guessing:** Any field that cannot be confirmed directly from primary municipal code text stays `UNVERIFIED`. Rules are never interpolated from neighboring cities.
2. **Two-Person Review Rule:** Single-maintainer governance remains active while Open Arbor operates with one steward. Once independent peer reviewers (practicing ISA Certified Arborists or municipal forestry staff) join the `@Arboracle-Ecosystem/ordinance-reviewers` team, any pull request modifying `data/ordinances/` requires approval from at least one reviewer who did not author the change. Until an independent reviewer signs a record, that record stays labeled as author-verified.
   To activate enforcement on `master`:
   - Create `@Arboracle-Ecosystem/ordinance-reviewers` and `@Arboracle-Ecosystem/stewards` in GitHub organization settings.
   - Uncomment the path ownership rules in [`.github/CODEOWNERS`](./.github/CODEOWNERS).
   - Enable GitHub branch protection on `master` with "Require a pull request before merging", "Require approvals: 1", "Require review from Code Owners", and required CI status check `verify` from [`.github/workflows/verify.yml`](./.github/workflows/verify.yml).
3. **Optional Reviewer Attribution:** Peer reviewers choose their public attribution mode on verified records:
   - `named`: public name, role label, and region label.
   - `role_only`: role and region label only (no personal name stored).
   - `anonymous_verified`: independent review boolean without personal or regional attribution.
   In all cases, personal email addresses, phone numbers, and street addresses stay out of JSON records.

## 3. Epistemic Layer Protection

Layer 1 (`determination-v1.0.0`), Layer 2 (`valuation-models-v0.3.0`), and Layer 3 (`practice-economics-v0.2.0`) remain separated per [docs/LAYERS.md](./docs/LAYERS.md). Changes that promote uncalibrated Layer 2 or Layer 3 models into Layer 1 statutory determinations are rejected unless backed by calibrated cohort evidence meeting declared kill criteria.

## 4. Credential Signing Key Custody and Expansion (`RAPPER` Badges)

1. **Solo-Founder Custody:** While Open Arbor operates under single-steward custody, George Steward generates and holds the offline Ed25519 issuer private key outside the repository and outside cloud build/runtime environments. Automated tests use ephemeral test keys only.
2. **Public Verification:** The repository publishes only the corresponding public verification key (`did:web:openarbor.org`) and a static credential revocation list so third parties can verify Open Badges 3.0 credentials offline.
3. **Multi-Steward Expansion:** When additional reviewing stewards join governance, new verification keys (`#key-YYYY-NN`) are appended to the published key document rather than overwriting earlier public keys, preserving offline verification for previously issued credentials.

## 5. Public Repository Hygiene

Internal workspace files, agent directives, private keys, and personal workstation paths are prohibited from public commits and pull requests and enforced by `scripts/check-public-hygiene.mjs`, `.githooks/pre-commit`, and `.github/workflows/verify.yml`.
