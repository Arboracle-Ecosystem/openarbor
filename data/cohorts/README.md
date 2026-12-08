# Published Longitudinal Field Cohort (`RAP_Field_Observation_v1`)

This directory stores the public, strictly zero-PII, anonymized longitudinal field cohort (`published_cohort.jsonl`) used to calibrate Open Arbor Layer 2 ecological models (`valuation-models-v0.3.0`) and Layer 3 practice economics (`practice-economics-v0.2.0`) against `H-RAP-1` through `H-RAP-3`.

## Privacy and Device Boundary

- Practitioners run `openarbor-rap observe` or record trees inside `/demo/`. All records remain strictly local on the practitioner's device unless the practitioner explicitly exports an anonymized `.jsonl` file and submits it via pull request.
- Every record in `published_cohort.jsonl` is validated against `schemas/rap_field_observation.schema.json` by `npm run check:cohort`.
- Forbidden client PII keys (`client_name`, `street_address`, `email`, `phone`, `parcel_apn`, and related fields) and unredacted emails or phones fail validation.
- Exact property coordinates are stripped; only coarsened `XXXXXX00+` (`~1.1 km` watershed grid cell) Plus Codes are permitted.

## Measurement Honesty and Negative Outcome Reporting

- Trees assessed without sonic tomography or micro-drilling resistograph evidence MUST use `internal_decay_method: "visual_only_unmeasured"` with `measured_t_over_r: null`.
- Target initial cohort size is `N = 10` live tree consultations (`targetCohortSize = 10`). Until 10 validated consultations are recorded, Layer 2 and Layer 3 models remain `UNCALIBRATED`.
- Positive, neutral, declining, and mortality outcomes (`twig_extension_cm`, `canopy_dieback_pct`, `infiltration_mm_hr`, `survival_status`) are reported symmetrically without filtering out negative results.
