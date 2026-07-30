<!--
Sync Impact Report
- Version change: [TEMPLATE] → 1.0.0 (initial ratification)
- Modified principles: none (first concrete adoption; all placeholders replaced)
- Added sections:
  - I. Code Quality
  - II. Testing Standards
  - III. User Experience Consistency
  - IV. Performance Requirements
  - Technology Constraints (Additional Constraints)
  - Development Workflow
  - Governance
- Removed sections: [PRINCIPLE_5_NAME] slot dropped — user requested exactly 4 principles
  (code quality, testing standards, UX consistency, performance), so the template's 5th
  principle slot was not filled.
- Templates requiring updates:
  - .specify/templates/plan-template.md ⚠ no edit needed — "Constitution Check" section reads
    this file dynamically at plan time; already exercised successfully in
    specs/001-product-catalog-update/plan.md.
  - .specify/templates/spec-template.md ⚠ no edit needed — already business-language-only,
    consistent with principles III/IV not leaking implementation detail into specs.
  - .specify/templates/tasks-template.md ⚠ no edit needed — generic task categorization
    (Setup/Foundational/Story/Polish) already accommodates testing- and performance-tagged
    tasks per feature; no new task category mandated by these principles.
  - .specify/templates/checklist-template.md ⚠ no edit needed — sample-only, replaced per
    checklist request.
- Follow-up TODOs: none.
-->

# Agência BK Constitution

## Core Principles

### I. Code Quality

Every change to `index.html` (or any future source file) MUST reuse the existing design
tokens and patterns rather than inventing new ones. Concretely:

- Colors, radii, and font choices MUST use the values already documented in
  `.design-sync/conventions.md` (`--abk-*` token vocabulary: accent `#C8F04A`, surfaces,
  text, border, radius scale, and the display/body font pair) — no ad-hoc hex values or
  one-off spacing numbers introduced without a documented reason.
- Structural patterns (card layout, badge/pill shape, checklist rows, section rhythm) MUST
  mirror an existing equivalent elsewhere in the page before a new pattern is invented.
  Copy-adapt, don't reinvent.
- No dead code: commented-out markup, unused styles, or leftover placeholder text MUST NOT
  be committed. `index_old.html` is the sole archival exception and MUST NOT be edited.
- Every edit MUST be traceable to a spec/plan requirement (FR-xxx) or an explicit user
  instruction — no incidental drive-by changes bundled into unrelated work.

**Rationale**: This is a hand-built, single-file static site with no linter, type system, or
compiler to catch drift. Token/pattern reuse is the only guardrail against the page slowly
diverging into inconsistent one-off styles that are expensive to reconcile later.

### II. Testing Standards

This repository has no automated test suite and none is required by this principle, but
every change MUST still be verifiably correct before it is considered done:

- Any content change (text, name, price) MUST be verified with a `grep` check proving the
  old value is fully removed and the new value appears in every expected location — the
  pattern established in `specs/001-product-catalog-update/quickstart.md` (grep-before/
  grep-after) is the required baseline technique.
- Any visual/layout change MUST be manually verified in a browser at both the desktop width
  and the existing mobile breakpoint (`max-width: 860px`), since that is the only breakpoint
  the page defines.
- A change is NOT complete until its corresponding spec Success Criteria (SC-xxx) have each
  been checked off against the live page, not assumed from reading the diff.

**Rationale**: Without a build/test pipeline, the only safety net is disciplined manual
verification. Making that verification procedure explicit and repeatable (grep + two-
breakpoint visual check) is what keeps "no tests" from becoming "no verification."

### III. User Experience Consistency

The site presents one continuous brand experience; nothing shipped may look or behave like
a bolted-on afterthought:

- Accent color (`--abk-accent` lime) is used for exactly one emphasis purpose per view —
  never flooded across multiple competing elements on the same screen.
- Typography rule is fixed: headings, prices/figures, and CTA labels use the display font
  (Space Grotesk); body copy uses the body font (Instrument Sans). No exceptions without a
  documented rationale in the relevant plan.md.
- Any UI element that has an established equivalent (bonus card, comparison list row,
  checklist item, pill badge) MUST reuse that equivalent's structure, spacing, and states
  rather than introducing a visually distinct variant for the same semantic purpose.
- Content that appears in more than one section describing the same entity (e.g., an
  included product/bonus) MUST be presented consistently across every section it appears
  in — same name, same inclusion status, same tone — so a visitor never sees conflicting
  claims about the same offer.

**Rationale**: The page's entire value proposition is credibility and polish ("presença
digital profissional"). Visual or narrative inconsistency directly undermines the product
being sold, making UX consistency a business requirement, not a cosmetic one.

### IV. Performance Requirements

The page's fast load is a competitive feature and MUST be preserved:

- No new external script, stylesheet, font, or tracking dependency may be added without an
  explicit justification recorded in the feature's plan.md — the current dependency set
  (Google Fonts for Space Grotesk/Instrument Sans, one inline `<script>`) is the baseline to
  protect, not a starting point to freely add to.
- Any image or media asset introduced MUST be compressed/served in a web-optimized format
  before being committed (no unoptimized PNG/JPEG exports).
- The site MUST remain deployable as a single static file with zero required build step;
  any change that would require introducing a bundler, transpiler, or server-side rendering
  step is a MAJOR change requiring explicit sign-off, not a routine content update.
- Changes MUST NOT introduce render-blocking resources ahead of the existing font
  preconnect/stylesheet pattern already established in `<head>`.

**Rationale**: Sub-second load on a marketing page directly affects conversion, and the
project's simplicity (no build step, minimal dependencies) is precisely what keeps that load
time low. Every added dependency is a tax on that.

## Technology Constraints

- Source of truth for all visual styling is inline in `index.html`'s `<style>` block and
  element `style` attributes — mirrored by hand into `.design-sync/` and `ds-build/` for the
  reverse-engineered component library. When `index.html` changes, the design-sync bundle
  MUST be re-synced per the procedure in `.design-sync/NOTES.md` before it's treated as
  authoritative documentation again.
- `index_old.html` is historical reference only and is out of scope for all feature work.
- No package manager, framework, or build tool is required to run or preview `index.html`;
  introducing one is a governance-level decision (see Governance below), not an
  implementation detail to be decided inside a single feature's plan.

## Development Workflow

- Every non-trivial content or layout change goes through the spec → plan → tasks flow
  (`/speckit-specify`, `/speckit-plan`, `/speckit-tasks`) so requirements, layout decisions,
  and verification steps are recorded before edits are made, per the precedent set in
  `specs/001-product-catalog-update/`.
- Plans MUST include a Constitution Check section that explicitly confirms alignment with
  Principles I–IV above (or documents a justified exception in Complexity Tracking).
- Quickstart validation guides MUST include the grep-based and breakpoint-based checks
  required by Principle II before a feature is reported complete.

## Governance

This constitution supersedes ad-hoc style preferences for any work touching this
repository's site content or structure.

- **Amendments**: Proposed via updating this file directly, describing the change, and
  regenerating the Sync Impact Report header. Any principle addition, removal, or
  redefinition MUST state its rationale in the same commit/PR.
- **Versioning policy**: Semantic versioning applied to this document —
  MAJOR for backward-incompatible governance/principle removals or redefinitions, MINOR for
  new principles or materially expanded guidance, PATCH for wording/clarification fixes with
  no rule change.
- **Compliance review**: Anyone editing `index.html` (or any future source) MUST self-check
  the diff against Principles I–IV before requesting review; the plan's Constitution Check
  gate is the enforcement point for feature-level work.

**Version**: 1.0.0 | **Ratified**: 2026-07-30 | **Last Amended**: 2026-07-30
