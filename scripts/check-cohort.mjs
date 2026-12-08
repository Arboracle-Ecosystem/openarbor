#!/usr/bin/env node
/**
 * Open Arbor Published Longitudinal Cohort Validator & Summarizer (scripts/check-cohort.mjs)
 * Validates every JSONL record in data/cohorts/published_cohort.jsonl against
 * schemas/rap_field_observation.schema.json, zero-PII bounds, coarsened Plus Codes,
 * instrument vs. visual_only_unmeasured t/R rules, and canonical SHA-256 digests.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  verifyFieldObservationRecord,
  summarizeObservationCohort,
} from '../src/core/fieldObservationLog.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_ROOT_DIR = path.resolve(__dirname, '..');

const NEGATIVE_SURVIVAL_STATES = new Set(['declining', 'dead', 'removed', 'failed', 'critical']);

export function loadPublishedCohortSummary(rootDir = DEFAULT_ROOT_DIR, targetCohortSize = 10) {
  const cohortRelPath = 'data/cohorts/published_cohort.jsonl';
  const cohortPath = path.join(rootDir, cohortRelPath);
  const schemaPath = path.join(rootDir, 'schemas/rap_field_observation.schema.json');
  const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));

  const records = [];
  const validationErrors = [];

  if (fs.existsSync(cohortPath)) {
    const raw = fs.readFileSync(cohortPath, 'utf8');
    const lines = raw.split(/\r?\n/);
    for (let idx = 0; idx < lines.length; idx += 1) {
      const line = lines[idx].trim();
      if (!line) continue;
      let parsed;
      try {
        parsed = JSON.parse(line);
      } catch (err) {
        validationErrors.push(`${cohortRelPath}:${idx + 1}: invalid JSON (${err.message})`);
        continue;
      }
      const check = verifyFieldObservationRecord(parsed, schema);
      if (!check.valid) {
        validationErrors.push(`${cohortRelPath}:${idx + 1}: ${check.errors.join('; ')}`);
        continue;
      }
      records.push(parsed);
    }
  }

  if (validationErrors.length > 0) {
    throw new Error(`Published cohort validation failed:\n  - ${validationErrors.join('\n  - ')}`);
  }

  const baseSummary = summarizeObservationCohort(records, targetCohortSize);

  const survivalCounts = {};
  const dates = [];
  const twigValues = [];
  const infiltrationValues = [];
  let positiveOrStableCount = 0;
  let negativeOutcomesCount = 0;

  for (const rec of records) {
    if (rec.recorded_date) {
      dates.push(rec.recorded_date);
    }
    const outcomes = Array.isArray(rec.longitudinal_outcomes) ? rec.longitudinal_outcomes : [];
    const latest = outcomes.length > 0 ? outcomes[outcomes.length - 1] : null;
    if (latest) {
      const status = String(latest.survival_status || 'Unspecified');
      survivalCounts[status] = (survivalCounts[status] || 0) + 1;
      if (NEGATIVE_SURVIVAL_STATES.has(status.trim().toLowerCase())) {
        negativeOutcomesCount += 1;
      } else {
        positiveOrStableCount += 1;
      }
      if (typeof latest.twig_extension_cm === 'number' && Number.isFinite(latest.twig_extension_cm)) {
        twigValues.push(latest.twig_extension_cm);
      }
      if (typeof latest.infiltration_mm_hr === 'number' && Number.isFinite(latest.infiltration_mm_hr)) {
        infiltrationValues.push(latest.infiltration_mm_hr);
      }
    }
  }

  dates.sort();
  const round1 = (n) => Math.round(n * 10) / 10;

  return {
    file_rel: cohortRelPath,
    ...baseSummary,
    calibrated: baseSummary.count >= baseSummary.target_cohort_size,
    calibration_status:
      baseSummary.count >= baseSummary.target_cohort_size ? 'CALIBRATED' : 'UNCALIBRATED',
    date_range:
      dates.length > 0 ? { start: dates[0], end: dates[dates.length - 1] } : null,
    survival_counts: survivalCounts,
    positive_or_stable_count: positiveOrStableCount,
    negative_outcomes_count: negativeOutcomesCount,
    mean_twig_extension_cm:
      twigValues.length > 0
        ? round1(twigValues.reduce((a, b) => a + b, 0) / twigValues.length)
        : null,
    mean_infiltration_mm_hr:
      infiltrationValues.length > 0
        ? round1(infiltrationValues.reduce((a, b) => a + b, 0) / infiltrationValues.length)
        : null,
    records,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  try {
    const summary = loadPublishedCohortSummary(DEFAULT_ROOT_DIR, 10);
    console.log(
      `[PASS] Published field cohort verified (N=${summary.count}/${summary.target_cohort_size}, calibrated=${summary.calibrated})`
    );
  } catch (err) {
    console.error(`[FAIL] ${err.message}`);
    process.exit(1);
  }
}
