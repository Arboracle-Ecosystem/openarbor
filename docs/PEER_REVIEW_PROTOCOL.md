# Peer Review Protocol for Municipal Tree Ordinances

Practicing ISA Certified Arborists and municipal urban forestry staff can independently verify Open Arbor's `CC0-1.0` municipal ordinance datasets in about 10 minutes per city. Verified independent reviews upgrade a municipality's provenance state from `Author-verified` to `Independent peer-reviewed` without compromising reviewer privacy.

## 1. Attribution Choices

Every peer reviewer chooses one of three public attribution modes recorded in `provenance.reviewer.attribution_mode`:

1. **`named`:** Displays your name, role label (for example `ISA Certified Arborist`), broad region label (for example `Central Texas`), and verification date.
2. **`role_only`:** Displays your credential or role label and broad region label without storing or displaying your personal name.
3. **`anonymous_verified`:** Marks `is_independent_reviewer: true` and the verification date without publishing a personal name or region.

In all three modes, Open Arbor prohibits storing personal email addresses, phone numbers, or street addresses in JSON files. The schema validator (`scripts/validate-ordinance.mjs`) fails any `role_only` or `anonymous_verified` record that retains `display_name`.

## 2. Ten-Minute Verification Steps

1. Open the primary statutory source link (`source_url`) and the per-city verification sheet in `data/ordinances/verification/` for the city you are reviewing.
2. Check Protected DBH, Heritage DBH, species overrides, and excepted species against the primary municipal code text.
3. Check permit triggers by work type, mitigation fee or caliper replacement ratios, and root-zone disturbance, cut/fill, impervious cover, and pruning rules.
4. Confirm that missing statutory provisions stay explicitly flagged as `UNVERIFIED` rather than estimated from another city.
5. Verify that every `VERIFIED` rule entry quotes the exact section number and verbatim sentence from the municipal code.

## 3. How to Submit Without Git or Command-Line Tools

Use the public GitHub forms rather than cloning the repository if you prefer a browser workflow:

- **Confirm or critique a city pack:** Open [Submit an independent arborist peer review](https://github.com/Arboracle-Ecosystem/openarbor/issues/new?template=peer-review.yml).
- **Flag a wrong rule or broken citation:** Open [Report an inaccurate or outdated municipal rule](https://github.com/Arboracle-Ecosystem/openarbor/issues/new?template=wrong-rule.yml).

## 4. Two-Person Review and Public Errata

As documented in [GOVERNANCE.md](../GOVERNANCE.md), Open Arbor tracks every rule change in the public errata log ([data/ordinances/CORRECTIONS.md](../data/ordinances/CORRECTIONS.md)) and moves pull requests on `data/ordinances/` to two-person approval as independent reviewers join `@Arboracle-Ecosystem/ordinance-reviewers`.

Under hypothesis `H-REV-1`, if no outside arborists complete an independent review within 10 weeks of outreach, covered records remain labeled `Author-verified (seeking peer reviewer)` while retaining verbatim statutory quotes, snapshot hashes, and public errata tracking.
