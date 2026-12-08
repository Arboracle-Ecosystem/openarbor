# Austin, TX Primary Ordinance Verification Sheet

- **Record ID:** `tx-austin`
- **Verification Date:** `2026-12-08`
- **Reviewer Attribution:** George Steward (`ISA Certified Arborist TX-362025A`, Project Maintainer), Author-verified (`attribution_mode: "named"`, `is_independent_reviewer: false`)
- **Verification Method:** `primary_text_read` (live Municode browser inspection on `2026-12-08`)
- **Primary Source URL:** `https://library.municode.com/tx/austin/codes/code_of_ordinances?nodeId=TIT25LADE_CH25-8EN_SUBCHAPTER_BTRNAARPRENSP_ART1TRNAARPR`
- **Companion Criteria URL:** `https://library.municode.com/tx/austin/codes/environmental_criteria_manual?nodeId=S3TRNAARPR_3.5.0DECR`

## Verified Statutory Text and Quotes

1. **Protected Tree Threshold (`Austin LDC § 25-8-602(3)`):**
   - Value: `19` inches DBH
   - Quote: `"PROTECTED TREE means a tree with a diameter of 19 inches or more, measured four and one-half feet above natural grade."`
2. **Heritage Tree Threshold and Listed Species (`Austin LDC § 25-8-602(1)`):**
   - Value: `24` inches DBH across listed species (Texas Ash, Bald Cypress, American Elm, Cedar Elm, Texas Madrone, Bigtooth Maple, All Oaks, Pecan, Arizona Walnut, Eastern Black Walnut)
   - Quote: `"HERITAGE TREE means a tree that has a diameter of 24 inches or more, measured four and one-half feet above natural grade, and is one of the following species: (a) Ash, Texas (b) Cypress, Bald (c) Elm, American (d) Elm, Cedar (e) Madrone, Texas (f) Maple, Bigtooth (g) All Oaks (h) Pecan (i) Walnut, Arizona (j) Walnut, Eastern Black"`
3. **Permit Triggers and Application Rules (`Austin LDC § 25-8-604(A)(2), (D)` & `§ 25-8-641`):**
   - Value: `protected: ["removal", "pruning"]`, `heritage: ["removal", "pruning"]`
   - Quote (`§ 25-8-604(D)`): `"For an application for preliminary plan, final plat, building permit, or site plan approval that proposes the removal of a heritage tree, the applicant must file a request for a variance to remove the heritage tree under Division 3 of this Article before the application may be administratively approved or presented to the Land Use Commission or City Council."`
   - Quote (`§ 25-8-641`): `"Removal of a heritage tree is prohibited unless the Planning and Development Review Department has issued a permit for the removal under this division. A permit to remove a heritage tree may be issued only if a variance is approved under Section 25-8-642 (Administrative Variance) or 25-8-643 (Land Use Commission Variance)."`
4. **Critical Root Zone and Crown Limits (`Austin ECM § 3.5.2.A.1` & `§ 3.5.2.A.2`):**
   - Value: `>= 50%` CRZ at natural grade, `<= 4` in cut/fill in Half CRZ, `0` cut/fill in Quarter CRZ, `<= 25%` foliage removal per growing season
   - Quote: `"At least fifty percent of the total area (square footage) of the Critical Root Zone must be preserved at natural grade, with natural ground cover. b. The entirety of the Half CRZ must be protected, with the exception that cut or fill of four inches or less is allowed within the Half CRZ. c. No cut or fill is allowed within the Quarter CRZ."`
5. **Urban Forest Replenishment Fund Mitigation Rate (`Austin ECM § 3.5.4.A.1` & `§ 3.5.4.B.3.b`):**
   - Value: `$200/in` of required mitigation (`$100/in` at `50%` for `8` to `18.9` in Appendix F, `$200/in` at `100%` for `19` to `23.9` in, `$600/in` at `300%` for `24+` in Heritage)
   - Quote (`§ 3.5.4.B.3.b`): `"Payments to the Urban Forest Replenishment Fund shall be made at $200 per inch of required mitigation or $75 per inch for certified affordable developments."`

## Corrections Recorded on `2026-12-08`

- Updated `source_url` from parent chapter link to active Municode node `TIT25LADE_CH25-8EN_SUBCHAPTER_BTRNAARPRENSP_ART1TRNAARPR`.
- Added full 10-species list to `heritage_species_thresholds` (including Texas Ash, Texas Madrone, Arizona Walnut, and Eastern Black Walnut alongside Oaks, Elms, Pecan, Bald Cypress, and Bigtooth Maple).
- Removed inaccurate `penalty_civil_per_tree: 500` and `penalty_citation: "Austin LDC § 25-8-644"`: primary Municode inspection confirmed `§ 25-8-644` governs Appeals of an administrative variance denial, not civil fines.

## Explicit Remaining Boundaries (`UNVERIFIED`)

- Separate enforcement civil penalty rate per unpermitted tree removed is not codified in `LDC Ch. 25-8, Subch. B, Art. 1` and remains marked `UNVERIFIED`.
- Municode returned HTTP `403` to automated non-browser HTTP GET requests; `source_snapshot_sha256` hashes this verified primary-excerpt sheet (`SHA-256` of `data/ordinances/verification/tx-austin.md`).
