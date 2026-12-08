#!/usr/bin/env node
/**
 * Open Arbor RAP-Spec v2.0 Zero-Dependency CLI Field Compiler
 * Usage:
 *   openarbor-rap compile <assessment.json> [--ordinance <id>] [--out <report.md>]
 *   openarbor-rap counter-notice <assessment.json> [--out <notice.md>]
 *   openarbor-rap economics <assessment.json> [--json]
 *   openarbor-rap attest <practitioner.json> <report1.json> <report2.json> <report3.json> [--out <badge.json>]
 *   openarbor-rap observe [<assessment.json> | --dbh <inches>] [--method visual_only_unmeasured|resistograph|sonic_tomography] [--stage <stage>] [--append <cohort.jsonl>]
 *   openarbor-rap observe --summary <cohort.jsonl> [--json]
 *   openarbor-rap sign-badge <badge.json> --key <private.pem> [--vm <did#key>] [--issuer-id <did>] [--out <signed.json>]
 *   openarbor-rap verify-badge <signed.json> [--did <did.json>] [--revocation <revocation-list.json>] [--json]
 *   openarbor-rap pubkey-multibase --pub <public.pem>
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateJsonSchema,
  lintRapEvidentiaryReport,
  compileRapEvidentiaryMarkdown,
  compilePreservationCounterNotice,
  computeRegenerativePracticeEconomics,
  mintOpenBadgeAttestation,
} from '../src/core/rapEngine.js';
import {
  createFieldObservationRecord,
  verifyFieldObservationRecord,
  serializeObservationCohortJsonl,
  summarizeObservationCohort,
} from '../src/core/fieldObservationLog.js';
import {
  exportPublicKeyMultibase,
  signOpenBadgeAttestation,
  verifyOpenBadgeAttestation,
} from '../src/core/badgeSignature.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const rapAssessmentSchema = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'schemas/rap_assessment.schema.json'), 'utf8')
);
const rapOpenBadgeSchema = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'schemas/rap_openbadge_v3.schema.json'), 'utf8')
);
const rapFieldObservationSchema = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'schemas/rap_field_observation.schema.json'), 'utf8')
);
const txOrdinances = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'data/ordinances/central_texas_ordinances.json'), 'utf8')
);
const orOrdinances = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'data/ordinances/rogue_valley_oregon_ordinances.json'), 'utf8')
);

const allMunicipalities = [
  ...(txOrdinances.municipalities || []),
  ...(orOrdinances.municipalities || []),
];

function findMunicipality(id) {
  if (!id) return null;
  return allMunicipalities.find((m) => m.id === id) || null;
}

function parseFlag(args, flag) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) {
    return args[idx + 1];
  }
  return null;
}

function loadAndValidateAssessment(filePath) {
  const absPath = path.resolve(process.cwd(), filePath);
  const raw = JSON.parse(fs.readFileSync(absPath, 'utf8'));
  const schemaRes = validateJsonSchema(raw, rapAssessmentSchema);
  if (!schemaRes.valid) {
    console.error(`[SCHEMA_VALIDATION_ERROR] ${filePath} failed schemas/rap_assessment.schema.json:`);
    for (const err of schemaRes.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
  return raw;
}

const [, , subcommand, ...restArgs] = process.argv;

if (!subcommand || subcommand === '--help' || subcommand === '-h') {
  console.log(
    [
      'Open Arbor RAP-Spec v2.0 CLI Field Compiler',
      'Commands:',
      '  compile <assessment.json> [--ordinance <id>] [--out <report.md>]',
      '  counter-notice <assessment.json> [--out <notice.md>]',
      '  economics <assessment.json> [--json]',
      '  attest <practitioner.json> <r1.json> <r2.json> <r3.json> [--out <badge.json>]',
      '  observe [<assessment.json> | --dbh <in>] [--city <id>] [--method <m>] [--stage <s>] [--append <cohort.jsonl>]',
      '  observe --summary <cohort.jsonl> [--json]',
      '  sign-badge <badge.json> --key <private.pem> [--vm <did#key>] [--issuer-id <did>] [--out <signed.json>]',
      '  verify-badge <signed.json> [--did <did.json>] [--revocation <revocation-list.json>] [--json]',
      '  pubkey-multibase --pub <public.pem>',
    ].join('\n')
  );
  process.exit(0);
}

if (subcommand === 'compile') {
  const fileArg = restArgs[0];
  if (!fileArg) {
    console.error('Error: missing <assessment.json> argument for compile.');
    process.exit(1);
  }
  const assessment = loadAndValidateAssessment(fileArg);
  const lint = lintRapEvidentiaryReport(assessment);
  if (!lint.valid) {
    console.error(`[EVIDENTIARY_LINTER_ERROR] ${fileArg} failed evidentiary verification:`);
    for (const err of lint.errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  const ordId =
    parseFlag(restArgs, '--ordinance') ||
    assessment.structural_baseline?.municipal_permit_disposition?.jurisdiction_id;
  const municipality = findMunicipality(ordId);
  const compiled = compileRapEvidentiaryMarkdown(assessment, { municipality });
  const outPath = parseFlag(restArgs, '--out');

  if (outPath) {
    fs.writeFileSync(path.resolve(process.cwd(), outPath), compiled.markdown, 'utf8');
    console.log(`Compiled RAP Evidentiary Report (${compiled.sha256}) -> ${outPath}`);
  } else {
    console.log(compiled.markdown);
  }
} else if (subcommand === 'counter-notice') {
  const fileArg = restArgs[0];
  if (!fileArg) {
    console.error('Error: missing <assessment.json> argument for counter-notice.');
    process.exit(1);
  }
  const assessment = loadAndValidateAssessment(fileArg);
  const res = compilePreservationCounterNotice(assessment);
  if (!res.can_preserve) {
    console.error(
      `[COUNTER_NOTICE_REFUSED] Tree t/R ratio (${res.t_over_r}) is below the 0.30 Mattheck stability threshold. Automatic preservation counter-notice cannot be issued without Level 3 crown load reduction engineering.`
    );
    process.exit(1);
  }
  const outPath = parseFlag(restArgs, '--out');
  if (outPath) {
    fs.writeFileSync(path.resolve(process.cwd(), outPath), res.notice_markdown, 'utf8');
    console.log(`Compiled Scientific Counter-Notice -> ${outPath}`);
  } else {
    console.log(res.notice_markdown);
  }
} else if (subcommand === 'economics') {
  const fileArg = restArgs[0];
  if (!fileArg) {
    console.error('Error: missing <assessment.json> argument for economics.');
    process.exit(1);
  }
  const assessment = loadAndValidateAssessment(fileArg);
  const econ = computeRegenerativePracticeEconomics(assessment);
  if (restArgs.includes('--json')) {
    console.log(JSON.stringify(econ, null, 2));
  } else {
    console.log(
      [
        '# Open Arbor 5-Year Practice Economics: Regenerative Stewardship vs. Tree Liquidation',
        '',
        `- **Legacy Removal Contractor Bid (One-Time):** $${econ.legacy_removal_model.one_time_gross_bid_usd.toLocaleString()} gross | **$${econ.legacy_removal_model.net_practitioner_margin_usd.toLocaleString()} net margin** | $0 recurring | Destroys $${econ.legacy_removal_model.client_biological_equity_destroyed_usd.toLocaleString()} in Holobiont Equity`,
        `- **RAP 5-Year Regenerative Stewardship Program:** $${econ.regenerative_stewardship_model.five_year_gross_revenue_usd.toLocaleString()} gross | **$${econ.regenerative_stewardship_model.net_practitioner_margin_usd.toLocaleString()} net margin** | ${econ.regenerative_stewardship_model.recurring_revenue_share_pct}% recurring | Preserves $${econ.regenerative_stewardship_model.client_biological_equity_preserved_usd.toLocaleString()} in Holobiont Equity`,
        `- **Practitioner Net Margin Advantage:** **+$${econ.comparison.practitioner_5yr_net_margin_advantage_usd.toLocaleString()} (${econ.comparison.margin_multiplier}x)**`,
      ].join('\n')
    );
  }
} else if (subcommand === 'attest') {
  const [practitionerFile, r1File, r2File, r3File] = restArgs;
  if (!practitionerFile || !r1File || !r2File || !r3File) {
    console.error('Error: attest requires <practitioner.json> <report1.json> <report2.json> <report3.json>');
    process.exit(1);
  }
  const practitioner = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), practitionerFile), 'utf8'));
  const r1 = loadAndValidateAssessment(r1File);
  const r2 = loadAndValidateAssessment(r2File);
  const r3 = loadAndValidateAssessment(r3File);

  const badge = mintOpenBadgeAttestation(practitioner, [r1, r2, r3], rapAssessmentSchema);
  const badgeValidation = validateJsonSchema(badge, rapOpenBadgeSchema);
  if (!badgeValidation.valid) {
    console.error('[BADGE_SCHEMA_ERROR] Minted badge failed schemas/rap_openbadge_v3.schema.json:', badgeValidation.errors);
    process.exit(1);
  }

  const outPath = parseFlag(restArgs, '--out');
  const jsonStr = JSON.stringify(badge, null, 2);
  if (outPath) {
    fs.writeFileSync(path.resolve(process.cwd(), outPath), jsonStr, 'utf8');
    console.log(`Minted RAPPER Open Badges 3.0 Credential -> ${outPath}`);
  } else {
    console.log(jsonStr);
  }
} else if (subcommand === 'observe') {
  const summaryPath = parseFlag(restArgs, '--summary');
  if (summaryPath) {
    const absSummaryPath = path.resolve(process.cwd(), summaryPath);
    if (!fs.existsSync(absSummaryPath)) {
      console.error(`Error: cohort file not found: ${summaryPath}`);
      process.exit(1);
    }
    const rawLines = fs
      .readFileSync(absSummaryPath, 'utf8')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const records = [];
    for (let i = 0; i < rawLines.length; i += 1) {
      let rec;
      try {
        rec = JSON.parse(rawLines[i]);
      } catch (err) {
        console.error(`[OBSERVATION_COHORT_ERROR] Line ${i + 1}: invalid JSON (${err.message})`);
        process.exit(1);
      }
      const check = verifyFieldObservationRecord(rec, rapFieldObservationSchema);
      if (!check.valid) {
        console.error(`[OBSERVATION_COHORT_ERROR] Line ${i + 1} failed verification:`);
        for (const err of check.errors) {
          console.error(`  - ${err}`);
        }
        process.exit(1);
      }
      records.push(rec);
    }
    const summary = summarizeObservationCohort(records);
    if (restArgs.includes('--json')) {
      console.log(JSON.stringify(summary, null, 2));
    } else {
      console.log(
        [
          `RAP Field Observation Cohort (${summaryPath}):`,
          `  Records verified: ${summary.count} / ${summary.target_cohort_size} (${summary.progress_pct}%)`,
          `  Instrument verified (t/R measured): ${summary.instrument_verified_count}`,
          `  Visual only (measured_t_over_r: null): ${summary.visual_only_count}`,
          `  Jurisdictions: ${summary.municipalities.join(', ') || 'none'}`,
          `  Species: ${summary.species.join(', ') || 'none'}`,
        ].join('\n')
      );
    }
    process.exit(0);
  }

  const firstArg = restArgs[0];
  let assessment = null;
  if (firstArg && !firstArg.startsWith('--')) {
    assessment = loadAndValidateAssessment(firstArg);
  } else {
    const dbhStr = parseFlag(restArgs, '--dbh');
    const dbhIn = Number(dbhStr);
    if (!Number.isFinite(dbhIn) || dbhIn <= 0) {
      console.error('Error: observe requires <assessment.json>, --dbh <inches>, or --summary <cohort.jsonl>.');
      process.exit(1);
    }
    const recordedDate = parseFlag(restArgs, '--date') || new Date().toISOString().slice(0, 10);
    assessment = {
      schema_version: 'RAP_v2',
      structural_baseline: {
        tree_tag: parseFlag(restArgs, '--tag') || 'OBS-01',
        species_common: parseFlag(restArgs, '--species') || 'Live Oak',
        species_scientific: parseFlag(restArgs, '--scientific') || 'Quercus virginiana',
        dbh_cm: Math.round(dbhIn * 2.54 * 100) / 100,
        plus_code_global: parseFlag(restArgs, '--plus-code') || '8624M38F+4X',
        assessment_date: recordedDate,
        municipal_permit_disposition: {
          jurisdiction_id:
            parseFlag(restArgs, '--city') || parseFlag(restArgs, '--municipality') || 'tx-austin',
        },
      },
      rhizosphere_and_root_collar: {
        root_flare_burial_depth_cm: Number(parseFlag(restArgs, '--burial-cm') ?? 0),
        stem_girdling_root_severity: parseFlag(restArgs, '--sgr') || 'None',
      },
      soil_and_microbiome_baseline: {},
      understory_and_guild_prescription: {},
    };
  }

  const obsOpts = {
    schema: rapFieldObservationSchema,
  };
  const methodFlag = parseFlag(restArgs, '--method');
  if (methodFlag) obsOpts.internal_decay_method = methodFlag;
  const tOverRFlag = parseFlag(restArgs, '--t-over-r');
  if (tOverRFlag !== null) obsOpts.measured_t_over_r = Number(tOverRFlag);
  const stageFlag = parseFlag(restArgs, '--stage');
  if (stageFlag) obsOpts.stage_executed = stageFlag;
  const notesFlag = parseFlag(restArgs, '--notes');
  if (notesFlag !== null) obsOpts.field_notes = notesFlag;
  const dateFlag = parseFlag(restArgs, '--date');
  if (dateFlag) obsOpts.recorded_date = dateFlag;
  const muniFlag = parseFlag(restArgs, '--municipality') || parseFlag(restArgs, '--city');
  if (muniFlag) obsOpts.municipality_id = muniFlag;
  const desigFlag = parseFlag(restArgs, '--designation');
  if (desigFlag) obsOpts.practitioner_designation = desigFlag;
  const credFlag = parseFlag(restArgs, '--credential');
  if (credFlag) obsOpts.practitioner_credential = credFlag;
  const plusCodeFlag = parseFlag(restArgs, '--plus-code');
  if (plusCodeFlag) obsOpts.plus_code_global = plusCodeFlag;

  let record;
  try {
    record = createFieldObservationRecord(assessment, obsOpts);
    const verifyRes = verifyFieldObservationRecord(record, rapFieldObservationSchema);
    if (!verifyRes.valid) {
      throw new Error(verifyRes.errors.join('; '));
    }
  } catch (err) {
    console.error(`[OBSERVATION_ERROR] ${err.message}`);
    process.exit(1);
  }

  const appendPath = parseFlag(restArgs, '--append');
  const outPath = parseFlag(restArgs, '--out');
  if (appendPath) {
    const absAppendPath = path.resolve(process.cwd(), appendPath);
    const existingRecords = fs.existsSync(absAppendPath)
      ? fs
          .readFileSync(absAppendPath, 'utf8')
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean)
          .map((l) => JSON.parse(l))
      : [];
    const nextCohort = [...existingRecords, record];
    const jsonlContent = serializeObservationCohortJsonl(nextCohort, rapFieldObservationSchema);
    fs.mkdirSync(path.dirname(absAppendPath), { recursive: true });
    fs.writeFileSync(absAppendPath, jsonlContent, 'utf8');
    console.log(
      `Appended zero-PII field observation (${record.observation_id}, cell ${record.coarsened_plus_code}) -> ${appendPath} (cohort size: ${nextCohort.length})`
    );
  } else if (outPath) {
    fs.writeFileSync(path.resolve(process.cwd(), outPath), JSON.stringify(record, null, 2), 'utf8');
    console.log(`Recorded zero-PII field observation (${record.observation_id}) -> ${outPath}`);
  } else {
    console.log(JSON.stringify(record, null, 2));
  }
} else if (subcommand === 'sign-badge') {
  const badgeFile = restArgs[0];
  const keyFile = parseFlag(restArgs, '--key');
  if (!badgeFile || badgeFile.startsWith('--') || !keyFile) {
    console.error('Error: sign-badge requires <badge.json> and --key <private.pem>.');
    process.exit(1);
  }
  const badge = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), badgeFile), 'utf8'));
  const privatePem = fs.readFileSync(path.resolve(process.cwd(), keyFile), 'utf8');
  const vm = parseFlag(restArgs, '--vm') || 'did:web:openarbor.org#key-2026-01';
  const issuerId = parseFlag(restArgs, '--issuer-id');
  const created = parseFlag(restArgs, '--created');

  const signed = signOpenBadgeAttestation(badge, privatePem, {
    verificationMethod: vm,
    ...(issuerId ? { issuerId } : {}),
    ...(created ? { created } : {}),
  });
  const badgeValidation = validateJsonSchema(signed, rapOpenBadgeSchema);
  if (!badgeValidation.valid) {
    console.error('[BADGE_SCHEMA_ERROR] Signed badge failed schemas/rap_openbadge_v3.schema.json:', badgeValidation.errors);
    process.exit(1);
  }
  const outPath = parseFlag(restArgs, '--out');
  const jsonStr = JSON.stringify(signed, null, 2);
  if (outPath) {
    fs.writeFileSync(path.resolve(process.cwd(), outPath), jsonStr, 'utf8');
    console.log(`Signed RAPPER Open Badges 3.0 Credential (eddsa-jcs-2022) -> ${outPath}`);
  } else {
    console.log(jsonStr);
  }
} else if (subcommand === 'verify-badge') {
  const signedFile = restArgs[0];
  if (!signedFile || signedFile.startsWith('--')) {
    console.error('Error: verify-badge requires <signed.json>.');
    process.exit(1);
  }
  const didFile = parseFlag(restArgs, '--did') || path.join(rootDir, 'web/.well-known/did.json');
  const revocationFile =
    parseFlag(restArgs, '--revocation') ||
    path.join(rootDir, 'web/credentials/revocation-list.json');

  const signedBadge = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), signedFile), 'utf8'));
  const didDoc = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), didFile), 'utf8'));
  const revocationList = fs.existsSync(path.resolve(process.cwd(), revocationFile))
    ? JSON.parse(fs.readFileSync(path.resolve(process.cwd(), revocationFile), 'utf8'))
    : null;

  const result = verifyOpenBadgeAttestation(signedBadge, didDoc, revocationList);
  if (restArgs.includes('--json')) {
    console.log(JSON.stringify(result, null, 2));
  } else if (result.valid) {
    console.log(
      `[PASS] RAPPER credential verified offline (${result.credentialId}) via ${result.verificationMethod}`
    );
  } else {
    console.error(`[FAIL] RAPPER credential verification failed (${result.credentialId}):`);
    for (const err of result.errors) {
      console.error(`  - ${err}`);
    }
  }
  process.exit(result.valid ? 0 : 1);
} else if (subcommand === 'pubkey-multibase') {
  const pubFile = parseFlag(restArgs, '--pub');
  if (!pubFile) {
    console.error('Error: pubkey-multibase requires --pub <public.pem>.');
    process.exit(1);
  }
  const pubPem = fs.readFileSync(path.resolve(process.cwd(), pubFile), 'utf8');
  console.log(exportPublicKeyMultibase(pubPem));
} else {
  console.error(`Unknown subcommand '${subcommand}'. Run with --help for usage.`);
  process.exit(1);
}
