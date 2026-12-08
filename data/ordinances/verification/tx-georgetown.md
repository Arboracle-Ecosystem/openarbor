# Georgetown, TX Primary Ordinance Verification Sheet

- **Record ID:** `tx-georgetown`
- **Verification Date:** `2026-12-08`
- **Reviewer Attribution:** George Steward (`ISA Certified Arborist TX-362025A`, Project Maintainer), Author-verified (`attribution_mode: "named"`, `is_independent_reviewer: false`)
- **Verification Method:** `primary_text_read` (live Municode browser inspection on `2026-12-08`, current through `Ord. No. 2025-54` adopted `2025-09-09`)
- **Primary Source URL:** `https://library.municode.com/tx/georgetown/codes/unified_development_code?nodeId=UNDECO_CH8TRPRLAFE`
- **Permit Chapters URL:** `https://library.municode.com/tx/georgetown/codes/unified_development_code?nodeId=UNDECO_CH3APPE`

## Verified Statutory Text and Quotes

1. **Protected Tree Threshold and Excepted Species (`Georgetown UDC Sec. 8.01.040.L`):**
   - Value: `12` inches DBH; `8` excepted species
   - Quote: `"Protected Tree: Any tree, excluding Hackberry, Chinaberry, Ashe Juniper (cedar), Mountain Cedar, Blueberry Juniper, Post Cedar, Chinese Tallow, and Mesquite, that has a diameter at breast height (DBH) of 12 inches or larger, excluding Heritage Trees."`
2. **Heritage Tree Threshold and Species (`Georgetown UDC Sec. 8.01.040.I`):**
   - Value: `26` inches DBH across `13` named species
   - Quote: `"Heritage Tree: Any of the following tree species that has a DBH of 26 inches or larger: Live Oak, Post Oak, Shumard Oak, Bur Oak, Chinquapin Oak, Monterey Oak, Bald Cypress, American Elm, Cedar Elm, Pecan, Walnut, Texas Ash, or Southern Magnolia."`
3. **Permit Triggers and 20% On-Site Protected Tree Preservation (`Georgetown UDC Sec. 8.02.030.A` & `B.1`):**
   - Value: `protected: ["removal"]`, `heritage: ["removal", "pruning"]`; `20%` minimum preservation
   - Quote (`Sec. 8.02.030.A`): `"Heritage Trees on any property located within the city limits and its ETJ may be removed only with either (1) the approval of a Tree Removal Permit pursuant to Chapter 3 of the UDC or (2) the approval of a development permit authorizing the removal."`
   - Quote (`Sec. 8.02.030.B.1`): `"The minimum percentage of Protected Tree inches required to be preserved on site shall be 20 percent (20%)."`
4. **CRZ Protection Zone and Crown Limit (`Georgetown UDC Sec. 8.01.040.C, E, G, M` & `Sec. 8.02.040.1.a`):**
   - Value: `1.0` ft/in CRZ, `>= 50%` CRZ undisturbed, `<= 4` in cut/fill, `<= 30%` crown pruning ceiling
   - Quote (`Sec. 8.02.040.1.a`): `"All construction or disturbance shall occur outside of the Critical Root Zone Protection Zone unless specifically approved."`
5. **Mitigation Ratios and Fee-in-Lieu Deferral (`Georgetown UDC Sec. 8.02.050.A.2` & `F`):**
   - Value: `1:1` (< 26 in Protected), `2:1` (>= 26 in non-Heritage Protected), `3:1` (Heritage); USD fee-in-lieu rate set by City Council resolution outside UDC Ch. 8
   - Quote (`Sec. 8.02.050.F`): `"Payment is due per Mitigation Inch at a rate set by City Council resolution. Refer to the fee schedule on the City's Development Manual for the current rates."`

## Corrections Recorded on `2026-12-08`

- Expanded `heritage_species_thresholds` from 7 species to all 13 codified species in `Sec. 8.01.040.I`.
- Expanded `excepted_species` from 4 species to all 8 codified species in `Sec. 8.01.040.L`.
- Updated `plan_rules.root_zone.crown_removal_max_pct` from `25` to `30` per `Sec. 8.01.040.M`.
- Replaced unverified hardcoded `$150` / `$300` cash-in-lieu rates and unverified `Sec. 8.02.070` civil penalty with `0` (`rate_per_inch: 0`) because `Sec. 8.02.050.F` explicitly defers fee-in-lieu USD amounts to a separate City Council fee resolution in the Development Manual.
- Removed uncodified `oak_months: [7, 8, 9, 10, 11, 12, 1]` because a full Municode search confirmed no Oak Wilt pruning calendar is codified in UDC Ch. 8 or Ch. 3.

## Explicit Remaining Boundaries (`UNVERIFIED`)

- Monetary rate per mitigation inch (held in separate City Council resolution / Development Manual) and separate civil penalty rate remain `UNVERIFIED`.
- Municode returned HTTP `403` to automated non-browser HTTP GET requests; `source_snapshot_sha256` hashes this verified primary-excerpt sheet (`SHA-256` of `data/ordinances/verification/tx-georgetown.md`).
