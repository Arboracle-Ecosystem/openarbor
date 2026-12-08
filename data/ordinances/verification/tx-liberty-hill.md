# Liberty Hill, TX Primary Ordinance Verification Sheet

- **Record ID:** `tx-liberty-hill`
- **Verification Date:** `2026-12-08`
- **Reviewer Attribution:** George Steward (`ISA Certified Arborist TX-362025A`, Project Maintainer), Author-verified (`attribution_mode: "named"`, `is_independent_reviewer: false`)
- **Verification Method:** `primary_text_read` (live HTTP fetch and parse on `2026-12-08`, current through `Ord. 22-O-04.06-01`)
- **Primary Source URL:** `https://ecode360.com/42969054`
- **Primary Snapshot SHA-256:** `bb2f8461242b728d3d2c12788cca03a76ff813b49855db6265dc3528c5033c2c`

## Verified Statutory Text and Quotes

1. **Protected Tree Threshold and Excepted Species (`Liberty Hill UDC § 6.07.01(c)(1)(A)`):**
   - Value: `8` inches DBH; `6` excepted species
   - Quote: `"A tree having a diameter of eight inches or more or any tree designated as a heritage tree provided in subsection (c)(9) is a protected tree except for Celtis occidentalis (Hackberry), Melia azedaragh (China-Berry), Sapium sebiferum (Chinese Tallow), Maclura pomifera (Osage-orange), Juniperus ashei (Texas Common Cedar), and Prosopis glandulosa (Honey Mesquite)."`
2. **Heritage Tree Threshold and Species Overrides (`Liberty Hill UDC § 6.07.01(c)(9)(A)`):**
   - Value: `26` inches general hardwood; Cedar Elm `25`, Italian Stone Pine `20`, Magnolia `14`, Post Oak `24`, Shumard/Texas Red Oak `21`
   - Quote: `"A hardwood tree having a trunk of twenty-six (26) inches or more (measured four and one-half feet above ground level) or any trees of the following species and size or larger are designated as heritage trees: Cedar Elm 25\"; Italian Stone Pine 20\"; Magnolia 14\"; Post Oak 24\"; Shumard Oak/Texas Red Oak 21\"."`
3. **30% Ascending Removal Exemption (`Liberty Hill UDC § 6.07.01(b)(3)(A)`):**
   - Value: `exemption_pct: 30`
   - Quote: `"A developer or homeowner may remove protected trees whose total diameters are not more than thirty percent (30%) of the diameter inches of all protected trees on the site without being subject to the tree replacement requirements."`
4. **Mitigation Ratio and Fee-in-Lieu Schedule (`Liberty Hill UDC § 6.07.01(c)(6)(B)`):**
   - Value: `8` to `19.9` in (`1.0` ratio, `$150/in`); `20` to `25.9` in (`2.0` ratio, `$300/in`); `26` in+ (`3.0` ratio, `$450/in`)
   - Quote: `"Diameter of Existing Tree | Tree Replacement Ratio Inches | Tree Replacement Fee (per inch): 8 to 19.9\" 1.0 $150.00; 20 to 25.9\" 2.0 $300.00; 26\" and larger or designated as Heritage 3.0 $450.00."`
5. **Critical Root Zone and Crown Limits (`Liberty Hill UDC § 6.07.01(b)(1)–(2)` & `(c)(7)(C)`):**
   - Value: `1.0` ft/in CRZ, `8` ft min radius, `50%` CRZ undisturbed, `<= 4` in cut/fill inside `1/2` CRZ, `<= 25%` impervious cover, `<= 30%` crown removal
   - Quote: `"A minimum of fifty percent (50%) of the CRZ of a protected tree shall be preserved at natural grade, with natural ground cover. If disturbance of the CRZ exceeds fifty percent (50%) of a protected tree, such tree will be considered removed."`
6. **Oak Wilt Window (`Liberty Hill UDC § 6.07.01(c)(2)(F)`):**
   - Value: `oak_months: [10, 11, 12, 1]`
   - Quote: `"Equipment shall be sterilized after each cutting. Pruning should be accomplished between the months of October and January. Treat and cover tree wounds as they are made."`
7. **Civil Penalty (`Liberty Hill UDC § 6.07.01(c)(8)(B)`):**
   - Value: `$1,000` per tree plus `2x` replacement
   - Quote: `"Any person who intentionally, knowingly, or negligently removes a protected tree in violation of this Article commits a Class C Misdemeanor and shall be required to replant replacement trees at two (2) times the amount specified in subsection (c)(5) and shall pay a civil penalty into the tree fund in the amount of $1,000.00 for each protected tree that was removed."`

## Corrections Recorded on `2026-12-08`

- Corrected general `heritage_threshold_inches` from `24` to `26`, and updated `heritage_species_thresholds` to the exact `§ 6.07.01(c)(9)(A)` species list (`Cedar Elm 25`, `Italian Stone Pine 20`, `Magnolia 14`, `Post Oak 24`, `Shumard/Texas Red Oak 21`; removing Live Oak/Bur Oak/Pecan generic overrides not listed in `(c)(9)(A)`).
- Updated `mitigation_fee_schedule`: `exemption_pct` from `20` to `30` (`§ 6.07.01(b)(3)(A)`), `heritage_rate_per_inch` from `300` to `450`, and tier upper bounds to `8–19.9 ($150/1x)`, `20–25.9 ($300/2x)`, `26+ ($450/3x)`.
- Corrected `plan_rules.survey.hardwood_min_dbh` (`8` to `6`), `crz_min_ft` (`10` to `8`), `removal_if_disturbed_pct` (`30` to `50`), `impervious_max_pct` (`20` to `25`), and `crown_removal_max_pct` (`25` to `30`).
