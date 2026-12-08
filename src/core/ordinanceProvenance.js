/**
 * Open Arbor Core: Ordinance Provenance, Expiry, Attribution & Quoted-Rule Validation
 * Pure ESM (Node + Browser compatible, zero Node-only imports).
 *
 * Implements:
 *   - Per-record citation review window & expiry (docs/LAYERS.md Section 3)
 *   - Optional reviewer attribution ('named' | 'role_only' | 'anonymous_verified')
 *   - Strict non-leakage checks for role_only and anonymous_verified records
 *   - Verbatim quoted_text gate for rules marked 'VERIFIED'
 *
 * License: AGPL-3.0-only
 */

export const DATASET_VERSION = '2.0.0';
export const DATASET_LAST_VERIFIED = '2026-10-23';
export const DEFAULT_REVIEW_WINDOW_DAYS = 365;
export const EXPIRING_SOON_DAYS = 30;

export const ALLOWED_ATTRIBUTION_MODES = ['named', 'role_only', 'anonymous_verified'];
export const ALLOWED_VERIFICATION_METHODS = [
  'primary_text_read',
  'official_pdf_parse',
  'municipal_staff_confirmation',
];
export const ALLOWED_RULE_STATUSES = ['VERIFIED', 'UNVERIFIED'];

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SHA256_HEX_RE = /^[a-fA-F0-9]{64}$/;
const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE_RE = /(?:\+?1[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]\d{3}[\s.-]\d{4}\b/;
const FORBIDDEN_REVIEWER_KEYS = new Set([
  'email',
  'phone',
  'phone_number',
  'contact',
  'address',
  'street_address',
]);
const POLLUTION_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Validate YYYY-MM-DD format and verify real UTC calendar date via round-trip.
 * @param {any} str
 * @returns {boolean}
 */
export function isValidIsoDate(str) {
  if (typeof str !== 'string' || !ISO_DATE_RE.test(str)) return false;
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function parseUtcDateMs(dateInput) {
  if (dateInput instanceof Date) {
    return Date.UTC(
      dateInput.getUTCFullYear(),
      dateInput.getUTCMonth(),
      dateInput.getUTCDate()
    );
  }
  if (typeof dateInput === 'string' && isValidIsoDate(dateInput)) {
    const [y, m, d] = dateInput.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  }
  const now = new Date();
  return Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
}

function formatUtcIsoDate(utcMs) {
  return new Date(utcMs).toISOString().slice(0, 10);
}

/**
 * Compute ordinance citation review window expiry state.
 * @param {object|null|undefined} provenance
 * @param {object} options - { now?: string | Date }
 * @returns {object}
 */
export function computeOrdinanceExpiry(provenance, options = {}) {
  const rawLastVerified = provenance?.last_verified;
  const lastVerified = isValidIsoDate(rawLastVerified)
    ? rawLastVerified
    : DATASET_LAST_VERIFIED;
  const rawWindow = Number(provenance?.review_window_days);
  const reviewWindowDays =
    Number.isFinite(rawWindow) && rawWindow > 0
      ? Math.round(rawWindow)
      : DEFAULT_REVIEW_WINDOW_DAYS;

  const nowUtcMs = parseUtcDateMs(options.now);
  const verifiedUtcMs = parseUtcDateMs(lastVerified);
  const daysSinceVerified = Math.floor((nowUtcMs - verifiedUtcMs) / 86400000);
  const daysUntilExpiry = reviewWindowDays - daysSinceVerified;
  const isExpired = daysSinceVerified > reviewWindowDays;
  const isExpiringSoon = !isExpired && daysUntilExpiry <= EXPIRING_SOON_DAYS;

  return {
    last_verified: lastVerified,
    review_window_days: reviewWindowDays,
    evaluated_date: formatUtcIsoDate(nowUtcMs),
    days_since_verified: daysSinceVerified,
    days_until_expiry: daysUntilExpiry,
    is_expired: isExpired,
    is_expiring_soon: isExpiringSoon,
    expiry_warning: isExpired ? 'Citation review overdue' : null,
  };
}

/**
 * Format reviewer attribution summary strictly respecting attribution_mode privacy guarantees.
 * Never exposes display_name when attribution_mode is 'role_only' or 'anonymous_verified'.
 * @param {object|null|undefined} reviewer
 * @returns {object}
 */
export function formatReviewerAttribution(reviewer) {
  if (!reviewer || typeof reviewer !== 'object') {
    return {
      attribution_mode: 'unattributed',
      is_independent_reviewer: false,
      label: 'Author-verified',
      detail_text: 'Author-verified (no reviewer metadata encoded)',
    };
  }

  const mode = ALLOWED_ATTRIBUTION_MODES.includes(reviewer.attribution_mode)
    ? reviewer.attribution_mode
    : 'role_only';
  const isIndependent = Boolean(reviewer.is_independent_reviewer);
  const baseLabel = isIndependent ? 'Independent peer-reviewed' : 'Author-verified';
  const roleLabel =
    typeof reviewer.role_label === 'string' ? reviewer.role_label.trim() : '';
  const regionLabel =
    typeof reviewer.region_label === 'string' ? reviewer.region_label.trim() : '';

  let detailParts = [];
  if (mode === 'named') {
    const displayName =
      typeof reviewer.display_name === 'string' ? reviewer.display_name.trim() : '';
    if (displayName) detailParts.push(displayName);
    if (roleLabel) detailParts.push(roleLabel);
    if (regionLabel) detailParts.push(regionLabel);
  } else if (mode === 'role_only') {
    if (roleLabel) detailParts.push(roleLabel);
    if (regionLabel) detailParts.push(regionLabel);
  } else {
    detailParts.push('Anonymous verified reviewer');
    if (regionLabel) detailParts.push(regionLabel);
  }

  const suffix = detailParts.length > 0 ? ` (${detailParts.join(', ')})` : '';
  return {
    attribution_mode: mode,
    is_independent_reviewer: isIndependent,
    label: baseLabel,
    detail_text: `${baseLabel}${suffix}`,
  };
}

/**
 * Summarize encoded statutory rules into verified quoted rules vs pending rules.
 * @param {Array<object>|null|undefined} rules
 * @returns {object}
 */
export function summarizeOrdinanceRules(rules) {
  const safeRules = Array.isArray(rules) ? rules : [];
  const verifiedRules = [];
  const pendingRules = [];

  for (const r of safeRules) {
    if (!r || typeof r !== 'object') continue;
    const hasQuote = typeof r.quoted_text === 'string' && r.quoted_text.trim().length > 0;
    if (r.status === 'VERIFIED' && hasQuote) {
      verifiedRules.push(r);
    } else {
      pendingRules.push(r);
    }
  }

  return {
    total_rules: safeRules.length,
    verified_quote_count: verifiedRules.length,
    pending_quote_count: pendingRules.length,
    verified_rules: verifiedRules,
    pending_rules: pendingRules,
  };
}

/**
 * Validate provenance metadata, attribution privacy invariants, quoted rules, and expiry warnings.
 * @param {object} record
 * @param {string} jsonPath
 * @param {object} options - { now?: string | Date }
 * @returns {{valid: boolean, errors: string[], warnings: string[], expiry: object}}
 */
export function validateProvenanceAndRules(record, jsonPath = '$', options = {}) {
  const errors = [];
  const warnings = [];
  const prov = record?.provenance;

  if (prov !== undefined && prov !== null && typeof prov === 'object') {
    if (prov.last_verified !== undefined && !isValidIsoDate(prov.last_verified)) {
      errors.push(
        `${jsonPath}.provenance.last_verified: "${prov.last_verified}" is not a valid YYYY-MM-DD calendar date`
      );
    }
    if (
      prov.source_retrieved !== undefined &&
      prov.source_retrieved !== null &&
      !isValidIsoDate(prov.source_retrieved)
    ) {
      errors.push(
        `${jsonPath}.provenance.source_retrieved: "${prov.source_retrieved}" is not a valid YYYY-MM-DD calendar date`
      );
    }
    if (
      prov.source_snapshot_sha256 !== undefined &&
      prov.source_snapshot_sha256 !== null &&
      (typeof prov.source_snapshot_sha256 !== 'string' ||
        !SHA256_HEX_RE.test(prov.source_snapshot_sha256))
    ) {
      errors.push(
        `${jsonPath}.provenance.source_snapshot_sha256: must be a 64-character hex digest`
      );
    }

    const rev = prov.reviewer;
    if (rev !== undefined && rev !== null && typeof rev === 'object') {
      const mode = rev.attribution_mode;
      if (!ALLOWED_ATTRIBUTION_MODES.includes(mode)) {
        errors.push(
          `${jsonPath}.provenance.reviewer.attribution_mode: invalid mode "${mode}"`
        );
      }
      if (mode === 'named') {
        if (typeof rev.display_name !== 'string' || rev.display_name.trim().length === 0) {
          errors.push(
            `${jsonPath}.provenance.reviewer.display_name: non-empty display_name is required when attribution_mode is "named"`
          );
        }
      } else if (mode === 'role_only' || mode === 'anonymous_verified') {
        if (rev.display_name !== undefined && rev.display_name !== null) {
          errors.push(
            `ATTRIBUTION_PRIVACY_VIOLATION at ${jsonPath}.provenance.reviewer.display_name: display_name must be omitted or null when attribution_mode is "${mode}"`
          );
        }
      }

      if (
        rev.consent_recorded_date !== undefined &&
        rev.consent_recorded_date !== null &&
        !isValidIsoDate(rev.consent_recorded_date)
      ) {
        errors.push(
          `${jsonPath}.provenance.reviewer.consent_recorded_date: "${rev.consent_recorded_date}" is not a valid YYYY-MM-DD calendar date`
        );
      }

      for (const key of Object.getOwnPropertyNames(rev)) {
        if (POLLUTION_KEYS.has(key)) {
          errors.push(
            `${jsonPath}.provenance.reviewer.${key}: prototype pollution key is forbidden`
          );
        }
        if (FORBIDDEN_REVIEWER_KEYS.has(key.toLowerCase())) {
          errors.push(
            `ATTRIBUTION_PRIVACY_VIOLATION at ${jsonPath}.provenance.reviewer.${key}: private contact field "${key}" is forbidden`
          );
        }
        const val = rev[key];
        if (typeof val === 'string') {
          if (EMAIL_RE.test(val)) {
            errors.push(
              `ATTRIBUTION_PRIVACY_VIOLATION at ${jsonPath}.provenance.reviewer.${key}: unredacted email detected`
            );
          }
          if (PHONE_RE.test(val)) {
            errors.push(
              `ATTRIBUTION_PRIVACY_VIOLATION at ${jsonPath}.provenance.reviewer.${key}: unredacted phone number detected`
            );
          }
        }
      }
    }
  }

  if (Array.isArray(record?.rules)) {
    record.rules.forEach((rule, idx) => {
      if (!rule || typeof rule !== 'object') return;
      if (rule.status === 'VERIFIED') {
        const secOk = typeof rule.section === 'string' && rule.section.trim().length >= 3;
        const quoteOk =
          typeof rule.quoted_text === 'string' && rule.quoted_text.trim().length >= 10;
        if (!secOk) {
          errors.push(
            `VERIFIED_RULE_MISSING_SECTION at ${jsonPath}.rules[${idx}]: VERIFIED rule requires non-empty section citation (>= 3 chars)`
          );
        }
        if (!quoteOk) {
          errors.push(
            `VERIFIED_RULE_MISSING_QUOTE at ${jsonPath}.rules[${idx}]: VERIFIED rule requires non-empty quoted_text (>= 10 chars)`
          );
        }
      }
    });
  }

  const expiry = computeOrdinanceExpiry(prov, options);
  if (expiry.is_expired) {
    warnings.push(
      `CITATION_REVIEW_OVERDUE: ${jsonPath} last_verified ${expiry.last_verified} exceeded ${expiry.review_window_days}-day review window (${expiry.days_since_verified} days old)`
    );
  } else if (expiry.is_expiring_soon) {
    warnings.push(
      `CITATION_REVIEW_EXPIRING_SOON: ${jsonPath} expires in ${expiry.days_until_expiry} day(s)`
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    expiry,
  };
}
