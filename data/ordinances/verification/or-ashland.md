# Ashland, OR Primary Ordinance Verification Sheet

- **Record ID:** `or-ashland`
- **Verification Date:** `2026-12-08`
- **Reviewer Attribution:** George Steward (`ISA Certified Arborist TX-362025A`, Project Maintainer), Author-verified (`attribution_mode: "named"`, `is_independent_reviewer: false`)
- **Verification Method:** `primary_text_read` (live HTTP retrieval on `2026-12-08`, Land Use Ordinance current through `Ord. 3296`)
- **Primary Source URL:** `https://ashland.municipal.codes/LandUse/18.4.5`
- **Primary Snapshot SHA-256 (`https://ashland.municipal.codes/LandUse/18.4.5.030`):** `28ecfceaabee5f86e00c50a7652b47d836f01144569c296abf1956b201fa992c`
- **Companion Sections Checked:**
  - `https://ashland.municipal.codes/LandUse/18.5.7.020` (`982d4cb2dbcc41c683025b562211775809f561a6258325819daad1c3c18496e0`)
  - `https://ashland.municipal.codes/LandUse/18.5.7.050`
  - `https://ashland.municipal.codes/LandUse/18.6.1.030` (`ac48e935f54e1e40a00961a066d084de9bb25c81c42ba502e50975d709e60edd`)

## Verified Statutory Text and Quotes

1. **Protected 6-Inch DBH Removal Permit Threshold (`AMC § 18.5.7.020.B.1–2` & `B.5`):**
   - Value: `6` inches DBH (commercial/industrial/employment/hospital/multi-unit zones); Tree topping permit also requires review
   - Quote: `"Removal of trees greater than six inches DBH on private lands zoned C-1, E-1, M-1, CM, or HC. 2. Removal of trees greater than six inches DBH on lots zoned R-2, R-3, and R-1-3.5 that are not occupied solely by a detached single-family dwelling and associated accessory structures including an accessory residential unit, or by a duplex."`
2. **Significant Tree Conifer vs. Deciduous Threshold (`AMC § 18.6.1.030`):**
   - Value: `18` caliper inches DBH conifer; `12` caliper inches DBH deciduous
   - Quote: `"Significant Tree. A conifer tree having a trunk 18 caliper inches or larger in diameter at breast height (DBH), or a deciduous tree having a trunk 12 caliper inches in diameter at breast height."`
3. **Tree Protection Plan and TPZ Fencing (`AMC § 18.4.5.030.B.1` & `C.1, C.6`):**
   - Value: Inventory trees on site and within `15` ft; `6` ft min chain-link fencing at TPZ or dripline; no unapproved excavation/trenching/grading/root pruning
   - Quote (`AMC § 18.4.5.030.C.1`): `"Chain link fencing, a minimum of six feet tall with steel posts placed no farther than ten feet apart, shall be installed at the edge of the tree protection zone or dripline, whichever is greater, and at the boundary of any common or public open space, riparian areas, or conservation easements that abut the parcel being developed."`
   - Quote (`AMC § 18.4.5.030.C.6`): `"No excavation, trenching, grading, root pruning, or other activity shall occur within the tree protection zone unless approved by the Staff Advisor."`
4. **Mitigation Planting and In-Lieu Payment Deferral (`AMC § 18.5.7.050.A` & `C`):**
   - Value: Minimum `1.5`-in caliper deciduous or `5` to `6` ft evergreen replacement tree; in-lieu fee established separately by City Council resolution
   - Quote (`AMC § 18.5.7.050.C`): `"If in the City’s determination no feasible alternative exists to plant the required mitigation, the applicant shall pay into the tree account an amount as established by resolution of the City Council."`
5. **Restoration Fee Enforcement Deferral (`AMC § 18.5.7.090.B.1`):**
   - Value: Standard per-caliper-inch restoration fee set by City Council resolution
   - Quote: `"The fee shall be paid into the City’s tree account and shall be a standard fee per caliper inch for the total number of caliper inches of the tree damaged or removed in violation of this chapter. The standard fee shall be in an amount as established by resolution of the City Council."`

## Corrections Recorded on `2026-12-08`

- Updated `source_url` from `/AMC/18.4.5` (`404`) to `/LandUse/18.4.5` (`HTTP 200`).
- Corrected deciduous Significant Tree overrides (`Quercus garryana 12`, `Quercus kelloggii 12`, `Arbutus menziesii 12`) and conifer override (`Pinus ponderosa 18`) per `AMC § 18.6.1.030`.
- Replaced uncodified `$75/$150/in` rates, `2:1` Heritage ratio, and `$1,000` penalty with `0` (`rate_per_inch: 0`, `replacement_ratio: 1`) because `AMC § 18.5.7.050.C` and `§ 18.5.7.090.B.1` defer monetary fee amounts to separate City Council fee resolutions.
- Removed mis-cited `plan_rules.pruning` entry pointing to `AMC § 18.4.5.040` (`§ 18.4.5.040` governs Performance Security bonds, not pruning standards).

## Explicit Remaining Boundaries (`UNVERIFIED`)

- Monetary amounts per caliper inch for payment-in-lieu (`§ 18.5.7.050.C`) and restoration penalties (`§ 18.5.7.090.B.1`) live in City Council fee resolutions outside Title 18 (`UNVERIFIED`).
- Zoning-specific exemptions (`§ 18.5.7.020.C`) apply to qualifying occupied single-family lots outside hillside/water-resource overlays.
