# AGENTS.md — Buildcore Portfolio Demo (`piolo-portfolio`)

Project-specific instructions for every agent working in this repository. Global fleet rules still apply; this file adds what is specific to this project.

## Project Profile
- Tier: standard — visual-quality-critical demo; no real money, no real personal data
- TDD: none in Stage 1 → targeted when estimator logic lands (Stage 4)
- Review: risk-gated
- Cold-start check: required
- Human-path check: required

## Workflow Configuration
- Git: `trunk-based.config[orchestrator]` — commit directly to `main`, conventional commits, no branch ceremony at this tier
- Tasks: `task-flat.config[orchestrator,pm]` — flat files in `vault/sprint/backlog/` → moved to `vault/sprint/done/` when complete, minimal frontmatter
- Worker: `worker-solo.standard[solo]` — one worker owns a task end-to-end; one logical unit = one verified commit
- Docs: living docs in `vault/ai/docs/`; decisions in `vault/ai/decisions/`; requirements in `SPEC.md`

## Project Rules (non-negotiable)
1. **Fictional transparency**: every page renders the persistent Portfolio Demo disclosure; the footer carries the fictional-company notice; every project is labeled "Sample Project"; every price/estimate is labeled "Illustrative". Never remove, dismiss, or obscure these.
2. **No real services**: no email delivery, no payments, no analytics, no external form backends, no real personal data. Contact/lead forms must visibly never send (local-only acknowledgement, labeled demo behavior).
3. **Boundaries**: work only inside this repository. Never touch DNS, Cloudflare, Caddy, tunnels, other projects' directories, or shared infrastructure. Never push to a remote or deploy — no deployment is authorized for this project.
4. **Dev server**: binds `127.0.0.1:5190` only (never `0.0.0.0`; 5173/5174 are reserved by another project on this host).
5. **Imagery**: no AI image generation unless the user explicitly asks. Licensed imagery only, with per-image source records in `vault/ai/docs/imagery-sources.md`.
6. **Library APIs**: verify current docs (Context7) before introducing or changing library usage; stack is pinned by `vault/ai/decisions/adr-001-architecture.md`.
7. **Commits**: one logical unit = one commit, verified with `git log --oneline -1`. Uncommitted work does not exist.

## UI Verification Policy
- A visual task is **not done** until desktop (1440×900) and mobile (390×844) screenshots of the affected states pass review. This host is headless — use headless Chromium per the global browser-isolation rules; store evidence under `vault/ai/evidence/`.
- Prefer screenshot-driven stabilization over feature expansion when the live UI is confusing, broken, or visually misleading.
- After the coder's visual pass, a second-level visual review runs with `pipeline/ux-architect` (vision-capable model) against current screenshots.

## Commands
- `pnpm dev` — dev server at `http://127.0.0.1:5190` (foreground; HMR)
- `pnpm dev:up | dev:status | dev:logs | dev:errors | dev:down` — dev-loop verbs; server log lands in `.dev/server.log`
- `pnpm build` — production build (must exit 0)
- `pnpm preview` — serve the production build locally
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm lint` — ESLint

## Stage Status
Public features through Stages 2–5 are implemented at source candidate `b7b4769` (2026-12-30); foundation and T-13 infrastructure checks are complete. Delivered feature records T-01–T-07 and T-09 are in `vault/sprint/done/`; clean-checkout/full interaction acceptance is recorded in `vault/ai/evidence/final-acceptance/README.md`. T-08 retains an unmet full-site fluid-typography criterion. Source was published with explicit user authorization to https://github.com/pioloavenido123-source/buildcore-demo using the user's account; initial remote SHA was verified. No deployment/infrastructure work is authorized. Admin, persistent visitor workflows and hosting remain deferred/unimplemented. Current evidence and metadata handoff: `vault/sprint/PLAN.md`.
