# Sprint Plan — Buildcore Portfolio Demo, Stages 2–5

> Task-flat config (`task-flat.config[orchestrator,pm]`): flat files in `vault/sprint/backlog/`
> moved to `vault/sprint/done/` on completion, no `ongoing/` ceremony. This file is the
> execution index the SDLC lifecycle gates on (Plan exit gate) and the home of the per-wave
> integration reports (Integrate phase). Task detail lives in the task files — never here.
>
> Deferred, NOT discarded: T-10 (admin CMS — requires a new ADR), T-11 (isolated lead
> workflows — requires T-10's ADR), T-12 (deployment — blocked on infrastructure approval;
> hosting remains unauthorized; source publication alone is separately authorized). They stay in `backlog/` with
> `status: deferred|blocked` and are not claimed as delivered.

## Status

Public implementation delivered through source candidate `b7b4769` (2026-12-30).
Foundation and infrastructure records remain done. T-01 through T-07 are moved to
`done/` with criterion-specific evidence and review references. T-09 is also moved
to done after committed clean-checkout all-route results. T-08 remains in backlog
for its explicit full-site fluid `clamp()` typography criterion.

**Verification complete; source published:** coordinator-owned full interaction
reruns passed, recorded in `vault/ai/evidence/final-acceptance/README.md`.
Coordinator pushed using authenticated account `pioloavenido123-source` and
verified remote `main` matched local commit
`57e12a810fe26d0a873a74fa77586f5fd956c813`.
Repository: https://github.com/pioloavenido123-source/buildcore-demo
This record-only publication update is pushed afterward and checked again.
No deployment, hosting or infrastructure change occurred.

**Metadata accepted:** coordinator independently inspected the reconciliation diff
and set the eight delivered task status fields to `done`. Original acceptance
criteria remain preserved, including the explicitly unmet optional full-site
fluid-typography follow-up in T-08. Responsive behavior and the requested visitor
journeys pass; this record does not claim every deferred polish item is finished.

## Wave order & dependencies

| Wave | Stage | Tasks | Serialization rationale |
|------|-------|-------|------------------------|
| 0 | infra | T-13 | Gates all Stage 2+ feature work (foundation handoff). Orchestrator-owned dev-setup gap closure, sanctioned by sprint-execution § Sprint-Start Dev Setup Audit. |
| 1 | 2 — Brand & Home | T-01 → T-02 | Single dispatch: shared artifact chain — T-01 sources imagery that T-02's home composition consumes. |
| 2 | 3 — Projects | T-03, T-04 | Single dispatch: both consume the same `src/content/projects.ts` seam. |
| 3 | 4 — Services + Estimator | T-05 ∥ T-06a, then T-06b | T-05 (services) parallels T-06's failing-tests authoring (disjoint files); T-06 implementation runs after its tests exist. |
| 4 | 5 — Content & Polish | T-07 → T-09 → T-08 | Sequential: about/contact pages, then all-route copy completion, then site-wide responsive/motion/a11y pass + final evidence set (screenshots capture finished content). |
| 5 | Integrate + final review | — | Full gate (build/typecheck/lint/check:adr/estimator tests/smoke), cold-start walkthrough, independent vision review of the complete evidence set. |

## Parallelism manifest

- Wave 0: T-13 — no parallel feature dispatch (it gates everything).
- Wave 1: one dispatch owning T-01+T-02 (shared artifact chain, deliberate).
- Wave 2: one dispatch owning T-03+T-04 (shared content seam, deliberate).
- Wave 3: T-05 dispatch ∥ T-06 failing-tests dispatch (write targets disjoint:
  `src/pages/ServicesPage.tsx` + `src/content/services.ts` vs `tests/unit/` estimator specs);
  then T-06 implementation dispatch (estimator UI + pure functions to green).
- Wave 4: strictly sequential (every task touches all routes' files).
- Sprint-start drift scan: trunk-based config, single main worktree, no linked worktrees (audit `worktree-claygo` PASS).

## TDD / BDD decisions (project profile: `TDD: targeted`)

- Estimator math (T-06) is deterministic-critical calculation logic → tests-first applies.
  `pipeline/sdlc-qa` is not dispatchable from this session; the failing estimator tests are
  authored by `pipeline/sdlc-tech-lead` (independent of the implementer) before implementation —
  a disclosed substitution, strictly stronger than implementer-self-tests.
- UI tasks: coder writes verification with the code (smoke + screenshots + DOM assertions);
  estimator unit tests are the only test-first gate.

## Per-task verification contract (every feature task)

1. Task acceptance criteria (task file) all met.
2. `pnpm typecheck` · `pnpm lint` · `pnpm build` · `pnpm check:adr` — exit 0.
3. `pnpm test:smoke` (established in T-13) — exit 0.
4. `pnpm test:unit` (from Stage 4/T-06 onward) — exit 0, once it exists.
5. Desktop 1440×900 + mobile 390×844 screenshots of affected states under
   `vault/ai/evidence/stage-0N/`, non-zero size, with per-image license records for any imagery.
6. Tech-lead review (`## Review` + `review_status`) before `done/`; Layer 2 CRITIC by the orchestrator.
7. One logical unit = one verified commit (`git log --oneline -1` non-empty; clean tree).

## Integration reports

### Candidate b7b4769 — reconciliation, 2026-12-30

Evidence read rather than re-executed by this documentation worker:

- Imagery registry: `vault/ai/docs/imagery-sources.md`; stage records and worker
  evidence under `vault/ai/evidence/stage-02/`, `stage-03/`,
  `stage-04-services/`, `stage-04-estimator/`, and `stage-05-content/`.
- Independent implementation review: `vault/ai/evidence/final-code-review.md`,
  approved with notes after bounded identifier fixes. Original navigation concern
  subsequently repaired in `c01ef34`; evidence:
  `vault/ai/evidence/navigation-repair/README.md` and `results.json`.
- Independent visual review: 42 captures under `vault/ai/evidence/final-visual/`.
  Its historical report records the original contrast finding, not automatic
  acceptance of repairs; `LOCATION.md` resolves its old `docs/ui/` paths.
  Repair `b7b4769` and 12 field captures/measurements are under
  `vault/ai/evidence/contrast-repair/`. The coordinator reports independent
  read-only delta acceptance: boundaries exceed 3:1, no remaining visual blockers.
- Coordinator reports a frozen-lock clean install in `.dev/verify-b7b4769`
  followed by typecheck, lint, build, ADR check, estimator unit tests (66/66),
  and genuinely cold-start smoke (1/1), all exit 0. The clone's retained
  `test-results/.last-run.json` records `status: passed`. This worker did not
  rerun these commands, and the smoke alone does not traverse all project slugs
  or unknown-route recovery. The separate final complete interaction reruns now
  pass; exact logs and zero exit files are committed in `7dac00f`.
- Coordinator reports current dev-setup audit: 9 pass, 0 gap. No new dev audit
  or server/browser activity was performed during record reconciliation.

- Final coordinator acceptance report `234a8d5`:
  `vault/ai/evidence/final-acceptance/README.md`. All six clean-checkout interaction
  scripts passed: projects, estimator, services, About/Contact, navigation and
  contrast (32 states); no browser errors, zero Contact submit requests/storage
  changes. This worker inspected retained results, not rerun the server/browser.

Counts after reconciliation: **10 done-directory records** (T-00, T-01–T-07,
T-09, T-13); **4 backlog records** (T-08, deferred T-10/T-11 and blocked hosting
T-12). Public frontend verification is recorded as passed, but the explicit T-08
fluid-typography criterion is not waived. Source publication and initial SHA check
were subsequently completed by the coordinator as recorded above.
T-10/T-11/T-12 are unimplemented.
