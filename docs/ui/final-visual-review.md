# Buildcore complete public UI — independent visual review

**Verdict: CHANGES_REQUIRED — one bounded accessibility finding.**

Reviewed on 2026-12-30 at http://127.0.0.1:5190/ using desktop 1440×900 and mobile 390×844 viewports. Initial route captures were made against committed source at `1391af2`. HEAD advanced to `f9e3f03` (review documentation) during verification. Other workers subsequently added test IDs to five source files; those changes were not authored, staged or committed by this reviewer and did not alter the reviewed layout or border classes.

This is public-interface acceptance evidence, not a cold-start, production-build, deployment or publication claim. The coordinator's unit-test/build results were not substituted for visual inspection.

## Blocking finding: editable control boundaries lack sufficient contrast

**Principle:** WCAG 2.2 AA, SC 1.4.11 Non-text Contrast: visual information necessary to identify controls must provide at least 3:1 contrast against adjacent colors. These controls rely on faint rectangular boundaries; their fill differences do not provide a sufficient alternative boundary.

| Location | Affected elements | Observed default border | Measured contrast |
| --- | --- | --- | --- |
| `src/pages/EstimatorPage.tsx:10` (`controlClass`) | Project type, Floor area, Finish tier | `border-carbon/25`, rendered over white as RGB(197,197,197) | 1.73:1 against white inside; **1.57:1 against concrete outside** |
| `src/pages/ContactPage.tsx:8` (`FIELD_CLASS`) | Invented name, Fictional email, Sample project type, Fictional project brief | `border-carbon/40`, rendered over white as RGB(162,162,162) | 2.55:1 against white inside; **2.32:1 against concrete outside** |
| `src/pages/ProjectsPage.tsx:77` | Search sample projects | `border-concrete/25`, rendered over carbon-soft as RGB(87,87,86) | **2.17:1 against inside; 2.48:1 against carbon outside** |

Measurements used the browser's computed CSS, canvas compositing of the actual alpha border over the control background, and standard sRGB relative-luminance contrast math. Estimator/contact measurements agreed at both viewports.

**Bounded repair:** darken the light-surface field boundaries and lighten the dark-surface search boundary until each reaches ≥3:1 against its adjacent background. Preserve current labels, sizes, error treatment, focus behavior and composition. No architecture, new components, imagery or redesign is required.

**Retest:** initial form/search controls and estimator error state at both viewports; recompute contrast; verify focus remains visibly distinct. Evidence: `review-*-estimator-input.png`, `review-*-contact-initial.png`, `review-*-projects.png`, plus estimator/result viewport captures below.

## Verified visual and interaction details

- **Home:** intentional carbon/orange architectural composition; clear headline-to-action hierarchy; all featured images decoded at both sizes. Desktop hero actions now fit within the 900px initial viewport. Mobile navigation is a deliberate five-column row rather than a stranded Contact link. Estimator teaser no longer announces future development; final contact teaser explicitly says nothing is sent and no reply will follow. No earlier homepage blocking finding remains.
- **Projects:** three complete cards with consistent image crops, titles, sample labels and metadata; responsive filter wrapping and full-width mobile search. Residential filter yields one card; nonsense search produces a designed empty state with a clear recovery action; Clear filters restores “3 sample projects.” Keyboard Enter operates the category button.
- **Cedar Ridge Residence:** courtyard exterior reference; light specifications/story panel; readable separated design-priority bullets; interior gallery with caption and photographer credit; next-project navigation.
- **Meridian Warehouse Loft:** structural exterior and columned-interior references; distinct adaptive-reuse narrative and scope; specifications and gallery stack cleanly on mobile.
- **North Lamar Studio:** facade and reflecting-courtyard references; commercial studio brief and public/private design priorities; no clipping of its long title or footer navigation.
- **Gallery:** keyboard activation of Cedar image 2 changes the displayed photograph, caption, credit and numbered selected state; `aria-pressed=true`. Selection is not conveyed by orange alone: the thumbnail also reads “Selected.” Other detail pages' default galleries were visually inspected; all decoded.
- **Services:** hierarchy separates the introductory promise, three service scopes, four-step process, FAQ and final actions. Desktop scopes form aligned columns; mobile content stacks without sideways scrolling. The final FAQ opens with keyboard Enter, exposes the honest no-services/no-enquiry answer and has visible focus.
- **Estimator input:** labeled controls, visible accepted area range, clear illustrative-only language and a designed no-result panel.
- **Estimator result:** default 1,200 sq ft residential/standard scenario shows $204,000–$276,000 with a $240,000 illustrative base. Materials, labor, management, exclusions and “not a quote” remain grouped with the result. The range fits mobile width without horizontal clipping.
- **Estimator error:** entering 99 produces a specific area-range error next to the field, focuses that field and clears the stale result. Error messaging is textual, not color-only.
- **About:** finished text-led editorial page with distinct premise, working method and fictional-team sections. Invented team members are individually labeled; no professional credentials or real construction outcomes are claimed.
- **Contact initial/error:** prominently instructs fictional information only and says nothing is sent/stored and no reply will follow. Labels remain visible; blank submission displays a summary plus field-specific errors and focuses the first field. Mobile acknowledgement-button text wraps inside its container rather than clipping.
- **Contact acknowledgement:** visibly states “Demo complete. Nothing was sent.” Confirmation receives focus; fields are cleared; retry resets to an empty form and focuses Invented name. No non-GET request was observed during either interaction run.
- **404:** `/not-a-page` displays a readable Page not found state, main navigation, demo disclosure, footer and Back to home action at both sizes.
- **Shared accessibility:** fresh-page Tab reveals the skip link at y=12; Enter focuses `main-content` at both sizes. Header links are at least 44px high; mobile destination links are about 71.6px wide. Keyboard filter/gallery/FAQ states were exercised. Reduced-motion mode was used for stable captures.
- **Transparency:** Portfolio Demo disclosure and fictional footer remain present on every reviewed route, including 404. Projects are Sample Projects; detail covers say “Not a Buildcore build”; galleries explicitly identify independent real-building reference photography. Estimator figures remain illustrative and not real quotes.
- **Overflow/images/copy:** every captured route/state had `scrollWidth <= innerWidth`; no broken or undecoded image remained after scrolling and decoding. Rendered text contained no Stage-number prose, placeholder-range promise, future-estimator promise or type-system explanation.

## Browser and live-server provenance

- Existing server: `pnpm dev:status` → `http://127.0.0.1:5190/ (pid 338177)`, exit 0. It was not stopped, restarted or reconfigured.
- `pnpm dev:errors` before and after review: no error lines, exit 0.
- MCP configuration: `/home/cmark/.config/opencode/opencode.json:246–254` explicitly launches Chromium with `--headless --browser chromium`.
- Running Chromium was independently inspected: `--headless --ozone-platform=headless --remote-debugging-pipe`, browser binary under `chromium-1247`, dedicated MCP profile `/home/cmark/.cache/ms-playwright-mcp/mcp-chrome-for-testing-979c300`.
- Each review batch created new, nonpersistent browser contexts with the specified viewport; contexts were closed by their owned handles. No owner-browser profile, desktop session or external service was accessed.
- Route sweep recorded **zero console warnings/errors, zero page errors, zero failed requests and zero HTTP responses ≥400**. The client-side 404 intentionally receives the app shell through the local server.
- Interactive sweep recorded **zero console warnings/errors, zero page errors and zero failed requests**; contact/estimator interaction recorded **zero non-GET requests**.
- One review-script locator was initially ambiguous because both main and confirmation had `tabindex=-1`; it was narrowed to the confirmation div and continued. Immediate post-click reset/skip reads were repeated after explicit DOM readiness; final settled state passed. These were verification-script synchronization issues, not application failures.

## Screenshot capture caveat

Full-page screenshots taken while the viewport was scrolled can composite the translated, fixed skip link into the middle of the stitched full-page image. This was independently checked: the unfocused skip link's real viewport rectangle is y=-84, and fresh viewport screenshots show no overlay. Do not report those stitched artifacts as visible live-page defects. Dedicated skip screenshots show its intended focused appearance. The result/acknowledgement viewport captures below are authoritative for those states' actual on-screen presentation.

## Screenshot manifest — all actually opened and visually inspected

All paths below are under **`/home/cmark/projects/piolo-portfolio/docs/ui/`**. Each desktop capture uses a 1440×900 viewport; each mobile capture uses a 390×844 viewport. Full-page output heights vary. Every file was verified nonempty with `ls -la docs/ui/review-*.png`.

| State | Desktop file | Bytes | Mobile file | Bytes |
| --- | --- | ---: | --- | ---: |
| Home | review-desktop-home.png | 1536160 | review-mobile-home.png | 984927 |
| Projects | review-desktop-projects.png | 502748 | review-mobile-projects.png | 487784 |
| Cedar detail | review-desktop-cedar.png | 1949664 | review-mobile-cedar.png | 511758 |
| Meridian detail | review-desktop-meridian.png | 1988567 | review-mobile-meridian.png | 480780 |
| North Lamar detail | review-desktop-north.png | 2464388 | review-mobile-north.png | 554049 |
| Services | review-desktop-services.png | 1116846 | review-mobile-services.png | 521550 |
| Estimator initial | review-desktop-estimator-input.png | 175412 | review-mobile-estimator-input.png | 158232 |
| Estimator result | review-desktop-estimator-result.png | 211075 | review-mobile-estimator-result.png | 187676 |
| Estimator error | review-desktop-estimator-error.png | 182075 | review-mobile-estimator-error.png | 163176 |
| About | review-desktop-about.png | 348189 | review-mobile-about.png | 290764 |
| Contact initial | review-desktop-contact-initial.png | 151632 | review-mobile-contact-initial.png | 134910 |
| Contact validation | review-desktop-contact-error.png | 172251 | review-mobile-contact-error.png | 153797 |
| Contact acknowledgement | review-desktop-contact-acknowledgement.png | 131005 | review-mobile-contact-acknowledgement.png | 114413 |
| 404 | review-desktop-404.png | 59013 | review-mobile-404.png | 47386 |
| Filtered projects | review-desktop-projects-filtered.png | 298395 | review-mobile-projects-filtered.png | 261444 |
| Empty projects | review-desktop-projects-empty.png | 157434 | review-mobile-projects-empty.png | 130617 |
| Selected gallery image | review-desktop-gallery-selected.png | 1961392 | review-mobile-gallery-selected.png | 505835 |
| Open FAQ | review-desktop-services-faq.png | 1134194 | review-mobile-services-faq.png | 534719 |
| Keyboard skip, viewport | review-desktop-skip.png | 308231 | review-mobile-skip.png | 56809 |
| Result, viewport | review-desktop-result-viewport.png | 94970 | review-mobile-result-viewport.png | 54518 |
| Acknowledgement, viewport | review-desktop-ack-viewport.png | 102596 | review-mobile-ack-viewport.png | 59971 |

## Scope, evidence placement and limits

Only review evidence was authored. No product source, shared component, package, test, plan, ignore rule, infrastructure, credential or historical commit was changed by this reviewer. No remote push or deployment occurred.

The coordinator requested relocation to `vault/ai/evidence/final-visual/`. This review role explicitly restricts file writes to `docs/ui/`, so relocation was not performed. These captures are this reviewer's artifacts, not another worker's. The precise review-only commit preserves them and removes their untracked-root condition; the coordinator can relocate the committed evidence under its own broader authorization. Do not claim the requested vault paths exist.

All named public routes and required input/result/error/acknowledgement states were rendered and visually inspected at both required viewports. This is not a full assistive-technology audit, exhaustive keyboard traversal, 200% zoom test, all-browser certification, all estimator combinations test, unknown-project-slug test, or cold-start gate. No redesign is requested; the sole acceptance blocker is the measured control-boundary contrast above.
