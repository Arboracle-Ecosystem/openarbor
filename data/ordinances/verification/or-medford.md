# Medford, OR Primary Ordinance Verification Sheet

- **Record ID:** `or-medford`
- **Verification Date:** `2026-12-08`
- **Reviewer Attribution:** George Steward (`ISA Certified Arborist TX-362025A`, Project Maintainer), Author-verified (`attribution_mode: "named"`, `is_independent_reviewer: false`)
- **Verification Method:** `primary_text_read` (live HTTP retrieval on `2026-12-08`, Medford Code current through `Ord. 2026-56`)
- **Primary Source URL:** `https://medford.municipal.codes/Code/6.700`
- **Primary Snapshot SHA-256 (`https://medford.municipal.codes/Code/6.725`):** `da2ece1ba371fbaad2bea588fde65c6c4792e4e125c18c8a4714793a7dd71178`
- **Companion Sections Checked:**
  - `https://medford.municipal.codes/Code/6.705` (`a631eaa0d921dc3080c258162849f4336b14088715f0c10ac8d96f17bf5eab58`)
  - `https://medford.municipal.codes/Code/6.720`
  - `https://medford.municipal.codes/Code/6.730`
  - `https://medford.municipal.codes/Code/6.750`

## Verified Statutory Text and Quotes

1. **Public/Street Tree Definition (`Medford Municipal Code § 6.705`):**
   - Value: `2` inches trunk diameter minimum (`<= 6` ft maturity or right-of-way trees)
   - Quote: `"Tree - A woody perennial, usually with one main trunk attaining a height of at least six feet at maturity or a trunk diameter of at least two inches, or shrubs when planted in the right of way or so near a right of way as to obstruct or interfere with public use of the right of way."`
2. **Public Property Tree Permit Trigger and Free 90-Day Permit (`MMC § 6.725(1), (3), (5)`):**
   - Value: Written permission from Parks and Recreation Director required for planting, pruning, root pruning, or removing any tree on public property; `1-3/4` in minimum replacement caliper
   - Quote (`§ 6.725(1)`): `"No person other than a city department employee shall plant, prune, root prune, remove, cut above ground, or otherwise disturb any tree on public property without prior written permission of the Parks and Recreation Director. The person obtaining the permit shall abide by the adopted standards."`
   - Quote (`§ 6.725(3), (5)`): `"The permit is free and is valid for 90 days from the date of issuance. ... Any tree removed must be replaced. All replacement trees shall be a minimum of 1-3/4\" caliper in size. All replacement trees must be chosen from a list of designated street trees provided by the city."`
3. **Root-Zone Excavation Prohibition on Public Property (`MMC § 6.720(5)`):**
   - Value: Trenching/excavation/paving across root zone of public trees prohibited
   - Quote: `"With regard to any tree on public property, except as provided in the adopted standards and these sections, no person shall: ... (5) Excavate any tunnel, ditch or trench, or lay any driveway, sidewalk or pavement through or across the root zone of any tree;"`
4. **Right-of-Way Maintenance and Mulch Restriction (`MMC § 6.730(1)`):**
   - Value: Abutting owners maintain public right-of-way landscaping; shredded bark only (no bark nuggets or chips)
   - Quote: `"Bark mulch applied within public right-of-way medians or planter strips shall be of shredded texture. Bark nuggets or chips shall not be applied."`

## Corrections Recorded on `2026-12-08`

- Fixed `source_url` from `/MMC/6.700` (`404`) to `/Code/6.700` (`HTTP 200`).
- Reclassified Medford from `Full_Rule_Record` to `Threshold_And_Fee_Record` so the model never claims uncodified private-property DBH rules, `heritage_species_thresholds` (`20`/`24` in), or uncodified `$50/$100/in` fee tiers.
- Set `dbh_threshold_inches` to `2` (`MMC § 6.705` public/street tree definition) and `heritage_threshold_inches` to `null`, noting that `MMC 6.700–6.750` governs public/street trees and `MLDC 10.780` governs development landscaping rather than private yard heritage tree removal.

## Explicit Remaining Boundaries (`UNVERIFIED`)

- Private-property tree protection DBH tiers, Heritage DBH overrides, cash-in-lieu fee tables, CRZ `%` disturbance caps, Oak Wilt calendars, and general violation fine amounts remain `UNVERIFIED` (not codified in `MMC §§ 6.700–6.750` or `MLDC § 10.780`).
