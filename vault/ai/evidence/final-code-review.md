# Final independent code review

Reviewer: sdlc-tech-lead  
Date: 2026-12-30  
Verdict: **CHANGES_REQUIRED** — one mandatory review-checklist compliance gap; no demonstrated visitor-facing correctness, privacy or secret-exposure blocker found.

## Reviewed candidate and scope

- Base: `850b89d` (foundation scaffold).
- Head: `545107692b75a5cf71b7bcd73b5ec5e4401f1b93` (includes implementation `1391af2`).
- Read the complete source/config/test/lockfile diff `850b89d..5451076`, not merely its stat, plus current router, bootstrap, shared disclosure/footer, NotFound, dev helper, strict compiler configuration and HTML shell.
- Read `AGENTS.md`, `SPEC.md`, the active Accepted ADR-001, estimator contract, imagery registry, project-detail task's explicit NotFound reuse requirement, and existing project/estimator/contact browser-verification scripts.
- No project-context skill is configured; no graph report is present. No separate project-context review checklist applies.
- Source is frozen. This dispatch changes only this review artifact, not task status, implementation, tests, configuration or architecture records.

## Mandatory compliance result

| Universal item | Result |
| --- | --- |
| Authentication / authorization | Not applicable: no accounts, authorization or tenant boundary. |
| Money safety | No real monetary transactions, schema or API. Invented whole-USD illustration intentionally follows the explicit rounded arithmetic contract; not a payment/accounting implementation. |
| Secret hygiene | No detected committed environment/credential/key files or credential-pattern matches in reachable tracked history; see limits below. |
| Test quality | Real literal-output/error/non-mutation assertions exercise the implementation. **Fail: required key-interaction `data-testid` attributes are absent.** |
| Import discipline | No cross-package relative imports or framework-dependent shared packages. |
| TypeScript strictness | Strict enabled; no actual `any` annotations or suppression directives found; typecheck passes. |
| Architecture | Client-only/local-state/pure calculation pattern retained. Explicitly requested reuse of the existing NotFound page is documented below rather than treated as an unbounded refactor mandate. |

### Blocking finding

- **[src/pages/EstimatorPage.tsx:111–140; src/pages/ContactPage.tsx:89–145; src/pages/ProjectsPage.tsx:48–78; src/components/ProjectGallery.tsx:30–38; src/components/Header.tsx:23–39] [blocking — checklist only]** Key interactive elements have no `data-testid` attributes anywhere in current source. The universal Build review checklist explicitly requires these for E2E stability. Current accessible-role/label selectors are useful and the inspected tests are meaningful; this is **not evidence that these interactions fail**, nor a security or privacy defect. Minimal correction: add stable identifiers to primary navigation, project filters/search, gallery selection, estimator controls/actions, and contact controls/actions; retain accessible names and existing assertions. Coordinator must route a bounded source follow-up because this dispatch explicitly prohibits source writes.

Fix commits: none.

## Architecture and optional notes

- **[src/pages/ProjectDetailPage.tsx:7–8] [advisory]** Importing NotFoundPage from another page is a narrow exception to ADR-001's router-only page import rule. Task T-04 explicitly requested this reuse and already documents it. The imported view has no state, side effects or reverse dependency: there is no present functional consequence or cycle. Do not expand the frozen release into a refactor; if reused elsewhere later, extracting the same view into shared UI is a small follow-up.
- **[src/pages/HomePage.tsx:32–51] [advisory]** Home duplicates the cover mapping now owned by project records. Current images agree, so there is no present defect. Adding/changing project imagery would require two edits, and an unknown ID falls back to a text tile. Prefer the existing `project.cover` seam during later content maintenance, not a new abstraction.
- **[src/layouts/RootLayout.tsx:11–24; src/pages/ProjectDetailPage.tsx:110–120] [advisory; runtime not verified here]** Only the bottom project-navigation links explicitly scroll to top. Other route links have no shared scroll/focus transition policy; the existing project verification script acknowledges retained scroll. Final human-path verification should include navigating from a long page's bottom CTA and browser Back. This review does not claim an independently reproduced failure or prescribe a router redesign.

Extensibility: typed content records, small presentational components and local state remain appropriate for this static demo. New projects/services extend the existing content seam; actual persistent leads/authentication would require the deferred backend ADR, not local-storage shortcuts. No global store, server, external delivery dependency or speculative adapter layer has been introduced.

## Journey and state reasoning (source-established)

- Cold first visit needs no configuration, account, database or previously stored data. All required public routes exist and render finished components; the unused PlaceholderPage and stale scaffold comments are not visitor-visible.
- Projects derive filtered results from category plus trimmed, case-insensitive search; empty-state reset clears both. Unknown project slugs render the existing NotFound view within the disclosure/footer layout. All current galleries contain three valid image records; keying the gallery by project ID resets selection when switching projects.
- Estimator starts with defaults and no current result. Any control edit clears result and error; invalid submission clears result and focuses area; valid submission calls the pure function. Reset restores defaults without a stale estimate. Function validation rejects invalid types, nonfinite/out-of-range areas and inherited enum keys. Whole-USD rounding order and remainder allocation match the explicit contract; fresh nested results/exclusions prevent mutation leakage.
- Contact state is local to the mounted page. Invalid submit prevents navigation, sets field errors and focuses the first invalid control. Valid submit clears values, replaces the form with an honest local-only acknowledgement and focuses it; reset clears errors and focuses the invented-name field. No asynchronous delivery, retry or persistent state exists to reconcile.
- No source path sends forms, saves inputs, calls payment services, emits analytics or writes browser storage. All runtime image/font sources are bundled assets. Fictional/sample/illustrative labels and non-sending warnings are present in actual render paths.

## Verification performed by this reviewer

These are independent non-browser review checks, not a claim of final integrated acceptance:

| Command | Exit | Result |
| --- | --- | --- |
| `pnpm typecheck` | 0 | `tsc --noEmit`, no diagnostics |
| `pnpm lint` | 0 | `eslint .`, no diagnostics |
| `pnpm test:unit` | 0 | 66 tests, 66 pass, 0 fail/skipped/todo |
| `pnpm check:adr` | 0 | `1 ADRs checked, 0 violations` |
| `git diff --check 850b89d..5451076` | 2 | Four trailing blank-line warnings in committed lint/typecheck evidence logs only; no implementation defect. |

Additional read-only searches:

- Reviewed source for fetch/XHR/beacon/storage/WebSocket/unsafe HTML and remote runtime URLs: no delivery/persistence/integration path found.
- Searched tracked current source for unfinished visitor copy; only unused scaffold/comment text and legitimate input placeholders remain.
- Checked tracked filenames across reachable history for environment, credential and private-key files, and searched reachable tracked text for common GitHub/OpenAI/AWS/private-key patterns: no matches. A supplemental current-tree password/API-key/bearer-assignment search also returned no matches. These are bounded pattern checks, not a guarantee against every possible secret or a dependency vulnerability audit.
- Existing browser scripts use actual control interactions for filters, gallery, estimate, validation and acknowledgement, with assertions on results/focus. Unit tests use no implementation mocks and include independent numeric expectations, boundaries and error cases.

## Explicit gaps and coordinator handoff

- Did **not** run browsers, inspect screenshots, restart/stop the shared dev server, rerun cold-start smoke, perform a fresh dependency installation or rerun production build. The dispatch assigns final visual review and cold-start/browser acceptance to other reviewers/coordinator; reported prior green build is context, not this reviewer's execution.
- No dependency vulnerability/advisory lookup, full binary-metadata privacy audit, fresh remote license verification, deployment/fallback verification or inaccessible/dangling Git-object secret audit was performed.
- Initial/final candidate tree contained unrelated untracked `docs/`; do not accidentally include it in publication without coordinator inspection. No such files were edited or staged here.
- Preserve the disclosed shared-index evidence commit race; no history rewriting is warranted.
- Coordinator owns the single checklist correction, its independent diff/checks, remaining visual and cold-start gates, and authorized public push. This review is not publication or whole-project completion approval.
