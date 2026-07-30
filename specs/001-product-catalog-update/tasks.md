---

description: "Task list template for feature implementation"
---

# Tasks: Atualização do Catálogo de Produtos (ReviewPro + Agenda Inteligente)

**Input**: Design documents from `/specs/001-product-catalog-update/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, quickstart.md

**Tests**: No automated test suite exists in this repository (static single-file site). Per the project constitution (Principle II — Testing Standards), verification tasks below use the grep-based + browser-breakpoint procedure instead of automated tests.

**Organization**: Tasks are grouped by user story (US1/US2/US3, from spec.md) so each can be shipped independently. All tasks touch the same file (`index.html`) unless noted, so within a story tasks run **sequentially**, not in parallel.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- File paths are exact; line numbers are the current locations in `index.html` at the time this plan was written — re-check with the Setup audit before editing if the file has since changed.

## Path Conventions

Single static file at repository root: `index.html`. No `src/`/`tests/` split — see plan.md's Structure Decision.

---

## Phase 1: Setup

**Purpose**: Establish the "before" baseline used by every story's verification task.

- [X] T001 Run baseline audit: `grep -n "Review Catcher\|29,90\|Agenda Inteligente" index.html` and record the matching line numbers (expected: `Review Catcher` at ~L189/L247/L279, `29,90` at ~L187/L196/L279, no `Agenda Inteligente` yet). This is the "grep-before" snapshot required by constitution Principle II.

**Checkpoint**: Baseline recorded — all user stories may now proceed.

---

## Phase 2: Foundational

*Not applicable.* This feature has no shared blocking infrastructure — each user story is a self-contained content edit to `index.html`. Proceed directly to Phase 3.

---

## Phase 3: User Story 1 - Renomear "Review Catcher" para "ReviewPro" (Priority: P1) 🎯 MVP

**Goal**: Every visible mention of "Review Catcher" in `index.html` becomes "ReviewPro".

**Independent Test**: `grep -n "Review Catcher" index.html` returns zero matches; `grep -n "ReviewPro" index.html` returns 3 matches (ecosystem card, comparison table, price block).

### Implementation for User Story 1

- [X] T002 [US1] Rename bonus card title from "Review Catcher" to "ReviewPro" in the ecosystem section card (`<h3>`), index.html:189
- [X] T003 [US1] Rename list item text from "Review Catcher (blindagem de reputação)" to "ReviewPro (blindagem de reputação)" in the value-comparison "Presença Digital Completa" column, index.html:247
- [X] T004 [US1] Rename list item text from "Review Catcher + App AgregaLink inclusos" to "ReviewPro + App AgregaLink inclusos" in the final price block's included-items list, index.html:279

### Verification for User Story 1

- [X] T005 [US1] Run `grep -n "Review Catcher" index.html` and confirm zero matches; run `grep -n "ReviewPro" index.html` and confirm exactly 3 matches at the locations above (SC-001, FR-001, FR-002)

**Checkpoint**: User Story 1 is fully functional and independently shippable — "ReviewPro" branding is consistent site-wide.

---

## Phase 4: User Story 2 - Reajustar o preço de referência do ReviewPro (Priority: P1)

**Goal**: The ReviewPro reference value shown on the site is R$ 89,90/mês everywhere it appears.

**Independent Test**: `grep -n "89,90" index.html` shows the value on the ReviewPro bonus badge; no `29,90` remains attached to ReviewPro (App AgregaLink's own `29,90` badge, elsewhere in the file, is untouched).

### Implementation for User Story 2

- [X] T006 [US2] Update the bonus badge value from "R$ 29,90/mês grátis" to "R$ 89,90/mês grátis" on the ReviewPro card (the badge directly above the title touched in T002), index.html:187

### Verification for User Story 2

- [X] T007 [US2] Run `grep -n "89,90"` (confirms new value present on ReviewPro badge) and `grep -n "29,90"` (confirms the only remaining match is the unrelated App AgregaLink badge at index.html:196, not ReviewPro) (SC-002, FR-003)

**Checkpoint**: User Stories 1 AND 2 both work independently — ReviewPro now shows the correct name and price everywhere.

---

## Phase 5: User Story 3 - Adicionar "Agenda Inteligente" ao ecossistema de bônus (Priority: P2)

**Goal**: A 4th bonus, "Agenda Inteligente" (R$ 49,90/mês, incluso na assinatura), appears consistently in all three places the site lists included bonuses.

**Independent Test**: `grep -n "Agenda Inteligente" index.html` returns ≥3 matches (ecosystem card, comparison table, price block); `grep -n "49,90" index.html` shows the value on its badge; page renders as a 2×2 card grid on desktop and collapses to 1 column at ≤860px.

### Implementation for User Story 3

- [X] T008 [US3] Change the ecosystem bonus grid container's inline style from `grid-template-columns:repeat(3, 1fr)` to `grid-template-columns:repeat(2, 1fr)` (2×2 layout) at index.html:174 — scoped to this element's inline `style` only; do **not** modify the shared `.grid-3` class rule at index.html:49 (per research.md decision #1)
- [X] T009 [US3] Add a new "Bônus 4" card after the existing App AgregaLink card in the ecosystem section (after index.html:201): title "Agenda Inteligente", 1-2 line description covering appointment scheduling for professionals attending clients, badge "R$ 49,90/mês grátis" — reuse the exact card markup/style pattern of the existing 3 cards (index.html:175-201)
- [X] T010 [US3] Add a new list item "Agenda Inteligente" (with `✓`) to the value-comparison "Presença Digital Completa" column's included-items list, after the App AgregaLink item, index.html:248
- [X] T011 [US3] Extend the final price block's included-items line to also mention "Agenda Inteligente" alongside ReviewPro and App AgregaLink, index.html:279 (depends on T004 — edits the same line already renamed in User Story 1)

### Verification for User Story 3

- [X] T012 [US3] Run `grep -n "Agenda Inteligente" index.html` (confirm ≥3 matches) and `grep -n "49,90" index.html` (confirm badge value present); visually confirm the ecosystem grid shows 4 cards in a balanced 2×2 layout on desktop (SC-003, SC-005, FR-005–FR-008)

**Checkpoint**: All three user stories are complete and independently verified.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and required housekeeping per the project constitution.

- [X] T013 Run the full validation guide in specs/001-product-catalog-update/quickstart.md end-to-end (all grep checks passed; desktop/≤860px mobile visual check NOT performed — no browser available in this environment, recommend manual check before merge), confirming FR-009 (assinatura price still R$ 190/mês) was not accidentally touched
- [ ] T014 [P] Re-sync the design-system bundle per `.design-sync/NOTES.md` ("To re-sync after HTML changes") so `.design-sync/conventions.md` and the `ds-build/` component previews reflect the renamed/repriced ReviewPro card and the new Agenda Inteligente card (required by constitution's Technology Constraints section) — **deferred**: this pushes to an external claude.ai design-system project and needs its own reviewed plan; run the `/design-sync` skill explicitly to complete it

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — run first.
- **Foundational (Phase 2)**: N/A — nothing blocks the user stories beyond Setup.
- **User Stories (Phase 3-5)**: All depend only on Setup (T001). They may proceed in priority order (US1 → US2 → US3) or, since they touch different lines, be done back-to-back by one editor without waiting on review of the previous story.
- **Polish (Phase 6)**: Depends on all three user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Depends only on T001. No dependency on US2/US3.
- **User Story 2 (P1)**: Depends only on T001. Independent of US1, but shares the same card region (index.html:184-192) — doing US1 first (T002) then US2 (T006) avoids re-locating the card twice.
- **User Story 3 (P2)**: Depends only on T001 for its card/comparison/grid work (T008-T010). Its price-block task (T011) depends on T004 (US1) because both edit index.html:279 — T011 must run after T004.

### Within Each User Story

- Implementation tasks before that story's verification task.
- T008 (grid layout) before T009 (new card) — the container must be resized before the 4th card is inserted, to review the layout correctly.

### Parallel Opportunities

- None within Phases 1-5 — every implementation task edits `index.html`, so tasks must run sequentially to avoid conflicting edits to the same file.
- T014 (design-sync re-sync, files under `.design-sync/`/`ds-build/`) can run in parallel with T013 (validation, no file writes) since they touch different files.

---

## Implementation Strategy

### MVP First

User Story 1 (P1) alone is independently shippable (T001-T005): fixes the branding inconsistency with the smallest possible change. However, since User Story 2 is also P1 and touches the same card, the practical MVP for this feature is **User Story 1 + User Story 2 together** (T001-T007) — shipping the new name without the corrected price (or vice versa) leaves the ReviewPro card in a half-updated state.

### Incremental Delivery

1. T001 (Setup) → baseline recorded.
2. T002-T005 (US1) → "ReviewPro" branding live. Stop and validate if desired.
3. T006-T007 (US2) → price corrected. Combined with step 2, this is the recommended MVP checkpoint.
4. T008-T012 (US3) → Agenda Inteligente added to all 3 listings.
5. T013-T014 (Polish) → full quickstart validation + design-sync re-sync.

### Single-Editor Strategy

Given every task touches the same file, this feature is best executed by one editor working the tasks in order (T001 → T014) rather than split across parallel workers — the "parallel team" pattern from the template does not apply here.
