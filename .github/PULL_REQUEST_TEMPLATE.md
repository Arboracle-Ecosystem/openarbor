## Summary

Describe the change and why it is needed.

## Verification Checklist

- [ ] No client PII (names, street addresses, phone numbers, emails, parcel IDs), private keys, internal workspace paths, or agent directives appear in the diff.
- [ ] Municipal ordinance edits include official primary `source_url`, updated `source_snapshot_sha256`, verbatim `quoted_text`, and a row in `data/ordinances/CORRECTIONS.md`.
- [ ] Reviewer attribution follows `named`, `role_only`, or `anonymous_verified` rules (`display_name` omitted when non-named; no personal email or phone stored).
- [ ] Unverified statutory sub-sections remain marked `UNVERIFIED` rather than interpolated.
- [ ] Local checks pass: `npm run check:hygiene`, `npm run check:cohort`, `npm run validate:ordinances`, `npm test`, and `npm run verify:parity`.
