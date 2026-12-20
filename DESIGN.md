---
version: alpha
name: Open Arbor Public Standard Interface
description: Canonical design tokens for Open Arbor (openarbor.org), a zero-dependency municipal tree protection and root-zone calculation instrument styled as a public ordinance codebook and survey plate.
colors:
  primary: "#2D5F73"
  paper: "#F4F0E6"
  paper-lifted: "#FAF7F0"
  paper-code: "#ECE6D8"
  ink: "#1D2521"
  survey-blue: "#2D5F73"
  survey-blue-dark: "#234B5B"
  survey-blue-wash: "#EBF1F3"
  oxide-red: "#B4472D"
  oxide-red-text: "#9A3720"
  oxide-red-wash: "#F7EAE6"
  rule: "#C9C0B2"
  rule-strong: "#857B6D"
  muted: "#5E665F"
  soil-wash: "#F2EFE6"
  night-deep: "#111614"
  night-card: "#18201D"
  night-elevated: "#1F2925"
  night-ink: "#F0EDE5"
  night-muted: "#B3BCB6"
  night-survey: "#74B0C7"
  night-oxide: "#E39580"
typography:
  display-title:
    fontFamily: "Iowan Old Style, Bitstream Charter, Charter, Palatino Linotype, Georgia, serif"
    fontSize: 40px
    fontWeight: "700"
    lineHeight: 46px
    letterSpacing: -0.015em
  section-h2:
    fontFamily: "Lato, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 24px
    fontWeight: "700"
    lineHeight: 31px
    letterSpacing: -0.01em
  lead:
    fontFamily: "Lato, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 26px
  body:
    fontFamily: "Lato, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
  legal-meta:
    fontFamily: "Lato, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 20px
  code-mono:
    fontFamily: "ui-monospace, Liberation Mono, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 20px
rounded:
  sm: 2px
  md: 3px
  lg: 4px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  touch-target: 44px
components:
  codebook-canvas:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  instrument-sheet:
    backgroundColor: "{colors.paper-lifted}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 16px
    typography: "{typography.body}"
  primary-action:
    backgroundColor: "{colors.survey-blue}"
    textColor: "{colors.paper-lifted}"
    rounded: "{rounded.sm}"
    height: 46px
    padding: 8px 14px
    typography: "{typography.body}"
  secondary-action:
    backgroundColor: "{colors.survey-blue-dark}"
    textColor: "{colors.paper-lifted}"
    rounded: "{rounded.sm}"
    height: 46px
    padding: 8px 14px
    typography: "{typography.body}"
  survey-plate-stage:
    backgroundColor: "{colors.paper-lifted}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: 12px
  crz-wash-band:
    backgroundColor: "{colors.survey-blue-wash}"
    textColor: "{colors.survey-blue-dark}"
    rounded: "{rounded.sm}"
    padding: 10px
    typography: "{typography.legal-meta}"
  srz-hazard-band:
    backgroundColor: "{colors.oxide-red-wash}"
    textColor: "{colors.oxide-red-text}"
    rounded: "{rounded.sm}"
    padding: 10px
    typography: "{typography.legal-meta}"
  oxide-alert-rule:
    backgroundColor: "{colors.oxide-red}"
    textColor: "{colors.paper-lifted}"
    rounded: "{rounded.sm}"
    padding: 4px 8px
    typography: "{typography.legal-meta}"
  soil-context-band:
    backgroundColor: "{colors.soil-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: 12px
    typography: "{typography.body}"
  code-block:
    backgroundColor: "{colors.paper-code}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: 12px
    typography: "{typography.code-mono}"
  hairline-rule:
    backgroundColor: "{colors.rule}"
    height: 1px
  strong-divider:
    backgroundColor: "{colors.rule-strong}"
    height: 1px
  footer-bar:
    backgroundColor: "{colors.paper-code}"
    textColor: "{colors.muted}"
    padding: 24px 0 36px 0
    typography: "{typography.legal-meta}"
  night-canvas:
    backgroundColor: "{colors.night-deep}"
    textColor: "{colors.night-ink}"
    typography: "{typography.body}"
  night-card-surface:
    backgroundColor: "{colors.night-card}"
    textColor: "{colors.night-muted}"
    rounded: "{rounded.md}"
    padding: 14px
    typography: "{typography.body}"
  night-elevated-bar:
    backgroundColor: "{colors.night-elevated}"
    textColor: "{colors.night-survey}"
    rounded: "{rounded.sm}"
    padding: 10px
    typography: "{typography.legal-meta}"
  night-oxide-flag:
    backgroundColor: "{colors.night-elevated}"
    textColor: "{colors.night-oxide}"
    rounded: "{rounded.sm}"
    padding: 6px 10px
    typography: "{typography.legal-meta}"
---

## Overview

Open Arbor is a public standard and zero-dependency municipal tree protection instrument, not a startup landing page. Pages open directly into live calculations, primary statutory tables, and verifiable citations.

This site exists so homeowners, practicing arborists, and municipal reviewers can determine tree protection rules and root zones locally without vendor lock-in or unverified guesswork.

Every visual element follows the discipline of a municipal codebook and architectural survey sheet: warm ordinance paper, survey blue measurement lines, oxide red structural warnings, crisp ink typography, and tabular citations carrying the design.

## Colors

Open Arbor uses two grounded surfaces defined in `web/styles.css` with CSS `light-dark()` tokens:

- **Ordinance Paper Daylight (default):** Anchored on `#F4F0E6` (`paper`), `#FAF7F0` (`paper-lifted`), and `#ECE6D8` (`paper-code`) with deep ink `#1D2521` (`ink`) and muted citation text `#5E665F` (`muted`). Hairlines use `#C9C0B2` (`rule`) and `#857B6D` (`rule-strong`).
- **Survey and Warning Accents:** Measurement boundaries and interactive actions use `#2D5F73` (`survey-blue`), `#234B5B` (`survey-blue-dark`), and `#EBF1F3` (`survey-blue-wash`). Structural root zone plates, oak wilt windows, and unverified gaps use `#B4472D` (`oxide-red`), `#9A3720` (`oxide-red-text`), and `#F7EAE6` (`oxide-red-wash`).
- **Field Studio Night Surface (`#oa-theme-toggle`):** Deep canopy charcoal `#111614` (`night-deep`), `#18201D` (`night-card`), and `#1F2925` (`night-elevated`) paired with `#F0EDE5` (`night-ink`), `#B3BCB6` (`night-muted`), `#74B0C7` (`night-survey`), and `#E39580` (`night-oxide`).

All ink and surface combinations satisfy WCAG AA contrast (`4.5:1` or higher for body text).

## Typography

Zero external font CDNs are permitted. Typography relies strictly on local system stacks declared in `web/styles.css`:

- **Display Serif (`--serif`):** Used on the codebook title (`h1`) and masthead wordmark (`Iowan Old Style`, `Bitstream Charter`, `Charter`, `Palatino Linotype`, `Georgia`, `serif`).
- **Interface Sans (`--sans`):** Used for navigation, forms, tables, body prose, and headings (`Lato`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `sans-serif`).
- **Technical Monospace (`--mono`):** Reserved for schema paths, CLI commands, ordinance IDs, SHA-256 digests, and JSON-LD previews (`ui-monospace`, `Liberation Mono`, `SFMono-Regular`, `Menlo`, `Consolas`, `monospace`).

Body copy stays at `16px` (`1rem`), legal citations and compact table headers stay at `14px` (`0.875rem`), and no readable text drops below `13px` across desktop or mobile viewports.

## Layout

Pages open immediately into the working tool, matrix, or reference sheet with zero full-height marketing banners:

- **Homepage (`/`):** Single-line masthead (`max-width: 1040px`) leading directly into the 3-input determination form, live root-zone cross-section SVG plate, plain-language answer rows, collapsible source drawer, 8-city coverage table, and builder command strip.
- **Interior Tools (`/demo/`, `/tools/`, `/ordinances/`, `/mcp/`, `/spec/`, `/boundary/`):** Sticky shared navigation (`max-width: 1280px`) with keyboard-accessible Understory popover and `Docs` link, followed by a compact document header (`max-width: 1120px`) and stacked work panels.
- **Mobile and Print Safety:** Global `overflow-x: clip` prevents horizontal scrolling at `390x844` while keeping sticky bars active. Wide tables switch to labeled stacked rows via container queries on narrow screens, and `@media print` formats Letter-size evidentiary sheets cleanly with zero navigation chrome.

## Elevation & Depth

Hierarchy is drawn with crisp `1px` borders (`#C9C0B2` and `#857B6D`) and subtle paper luminance steps (`#F4F0E6` to `#FAF7F0`) rather than heavy drop shadows or frosted-glass panels. Elevated shadows appear only on modal dialogs (`<dialog closedby="any">`) and floating navigation popovers.

## Shapes

Corners stay architectural and restrained: `2px` (`sm`) on buttons, inputs, code blocks, and survey plates; `3px` (`md`) on cards; `4px` (`lg`) on dialogs; and `9999px` (`full`) reserved exclusively for semantic step badges and status indicators inside data surfaces.

## Motion & Micro-interaction

Transitions name explicit CSS properties (`background-color`, `border-color`, `color`, `transform`, `block-size`) at `160ms` to `200ms` ease-out and never use `transition: all`. All animations and transitions are gated on `@media (prefers-reduced-motion: no-preference)` and neutralized under `@media (prefers-reduced-motion: reduce)`.

## Voice & Content Strategy

Write like a municipal surveyor and field arborist: direct, plain English, exact citations, and visible epistemic boundaries. Separate Layer 1 statutory determinations (`determination-v1.0.0`) from Layer 2 valuation models (`valuation-models-v0.3.0`) and Layer 3 practice economics (`practice-economics-v0.2.0`). Keep missing municipal sub-rules visible as `UNVERIFIED`.

Maintain strict house style across every public file: spaced `Open Arbor` in prose, zero client PII, zero external CDNs, zero raw Markdown backticks in `web/index.html`, zero em dashes, zero en dashes, zero spaced hyphens used as dashes, zero exclamation points, and zero filler words.

## Components

- **Determination Form (`#oa-determination-form`):** Three compact fields (species, trunk DBH in inches, city) with a single `46px` survey-blue `Check tree` submit button and `4.5 ft` DBH note.
- **Survey Cross-Section Plate (`#oa-cross-section-plate`):** Inline vector elevation depicting DBH, grade `0.0`, oxide-red structural root plate (`SRZ`), and survey-blue `CRZ` / `TPZ` boundary.
- **Evidence Disclosure (`details.oa-disclosure`):** Collapsed-by-default statutory provenance drawer exposing ordinance section links, encoded thresholds, formulas, verification metadata, and primary quoted text.
- **Responsive Statutory Table (`.table-wrapper .data-table`):** Scrollable keyboard-focusable region on desktop (`tabindex="0"`) transitioning into labeled mobile cards on narrow screens.
- **Public-Standard Footer (`.oa-codebook-footer`, `.app-footer`, `.oa-footer`):** Dual-license links (`AGPL-3.0-only`, `CC0-1.0`), determination boundary notice, open cross-site links (`soilgrower.com`, `myceliate.cv`, `stim.bio`, `stim.buzz`), and machine discovery endpoints (`llms.txt`, `llms-full.txt`, `sitemap.xml`).

## Do's and Don'ts

Do open every page directly into the working instrument, table, or specification without a marketing splash screen.

Do surface exact statutory section numbers, verification dates, and `UNVERIFIED` sub-rule gaps in plain view.

Do keep every interactive control at `44px` minimum target height on touch viewports with clear `:focus-visible` outlines.

Don't load external fonts, external stylesheets, external analytics scripts, or third-party CDNs on any route.

Don't render raw backticks in `web/index.html`, invent unverified soil or decay measurements, or present model estimates as statutory law.

Don't use em dashes, en dashes, spaced hyphens, exclamation points, or promotional filler copy.
