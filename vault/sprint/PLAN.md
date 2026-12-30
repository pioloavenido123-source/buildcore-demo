# Sprint Plan — Buildcore Portfolio Demo, Stages 2–5

> Task-flat config (`task-flat.config[orchestrator,pm]`): flat files in `vault/sprint/backlog/`
> moved to `vault/sprint/done/` on completion, no `ongoing/` ceremony. This file is the
> execution index the SDLC lifecycle gates on (Plan exit gate) and the home of the per-wave
> integration reports (Integrate phase). Task detail lives in the task files — never here.
>
> Deferred, NOT discarded: T-10 (admin CMS — requires a new ADR), T-11 (isolated lead
> workflows — requires T-10's ADR), T-12 (deployment — blocked on infrastructure approval;
> no push/remote/deploy is authorized for this project). They stay in `backlog/` with
> `status: deferred|blocked` and are not claimed as delivered.

## Status

Executing — lifecycle run started 2026-12-30. Stage 1 complete at `ead7c2a` (T-00 done).
T-13 infra gate closed first per foundation handoff; feature waves follow in stage order.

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

(appended by the orchestrator per wave, below)
