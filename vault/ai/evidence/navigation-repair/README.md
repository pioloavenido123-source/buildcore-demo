# Route navigation repair — 2026-12-30

Baseline: `befc858` (stable interaction attributes already committed).
Scope: `RootLayout.tsx`, new `RouteTransition.tsx`, and this evidence directory.
No page, stylesheet, dependency, router-mode or independent-test edits.

## Behavior policy

- Initial load: leave focus and native initial anchor positioning alone.
- PUSH/REPLACE to a different pathname or query: focus `main-content` without
  scrolling it, then scroll instantly to page top, or the destination fragment
  if supplied and found.
- Same-page anchors: preserve native scrolling/focus, including the skip link.
- Back/Forward (POP): restore the last observed position for that history entry,
  without explicitly moving focus. Unrecorded entries use their fragment or top.
- Positions live only in the mounted layout's memory, keyed by history key and
  URL parts. No persistence or data collection is added.
- Native automatic history restoration is disabled while this effect owns it,
  then restored on cleanup, avoiding competing scroll restorers.
- All programmed scrolling is instant; no smooth motion even without a reduced
  motion preference.

## Reproduction and results

Run from the repository root against the existing helper-managed server:

```sh
env -u DISPLAY -u WAYLAND_DISPLAY \
  PLAYWRIGHT_BROWSERS_PATH=/home/cmark/.cache/ms-playwright \
  node vault/ai/evidence/navigation-repair/verify.mjs
```

Playwright 1.61.1, explicit `chromium.launch({headless:true})`, fresh test-owned
contexts, no persistent profile or desktop attachment. Desktop viewport:
1440×900; mobile: 390×844 with reduced motion requested. No server restart.
No arbitrary delays; waits use route/load/font conditions and observed geometry.
Links are clicked through real rendered controls; Back/Forward uses browser
history traversal. `evaluate` is used for measurements and font readiness only.

Exact machine results are in `results.json`. Both viewports passed:

| Check | Desktop | Mobile |
| --- | ---: | ---: |
| Initial focus | BODY | BODY |
| Home bottom CTA departure scrollY | 4309 | 6466 |
| Contact arrival scrollY | 0 | 0 |
| Contact main top | 97 | 165 |
| Contact h1 top | 233 | 269 |
| Contact arrival focus | main-content | main-content |
| Home Back restored scrollY | 4309 | 6466 |
| Contact Forward restored scrollY | 0 | 0 |
| Native services anchor scrollY | 1108 | 1144 |
| Services anchor Forward restored scrollY | 1108 | 1144 |
| Services bottom CTA departure scrollY | 3438 | 5203 |
| Services-to-contact arrival scrollY | 0 | 0 |
| Services Back restored scrollY | 3438 | 5203 |
| Skip link main top | 0 | 0 |

Both CTA arrivals focus main, show the initial heading, and retain disclosure and
header. Keyboard skip still moves focus to main. Native services anchors honor
the existing 160px scroll margin. No horizontal overflow, console/page errors or
failed requests were observed. Desktop/mobile arrival screenshots were visually
inspected. On mobile the stacked form is naturally below the introductory copy;
the destination starts at its heading, not midway through its form.

The first verification-script run used an exact 160px anchor-margin assertion and
failed on native fractional layout (159.828125px). The assertion now allows less
than half a CSS pixel, without changing app code or navigation behavior.
The subsequent complete desktop/mobile run passed.

## Commands

All executed separately after baseline `befc858`:

- `pnpm typecheck`: exit 0, no errors.
- `pnpm lint`: exit 0, no errors.
- `pnpm build`: exit 0; 56 modules transformed, built in 977ms.
- `pnpm check:adr`: exit 0; `1 ADRs checked, 0 violations`.
- `pnpm test:unit`: exit 0; 66 tests, 66 pass, 0 fail, 0 skipped.
- Browser verification command above: exit 0, `errors: []` for both viewports.

Existing shared server: http://127.0.0.1:5190/ (pid 338177).
Cold-start smoke was not run because it would restart the reviewer's server.
These are targeted development checks, not a full-site acceptance declaration.

## Screenshots

Directory: `/home/cmark/projects/piolo-portfolio/vault/ai/evidence/navigation-repair/`

| File | Bytes |
| --- | ---: |
| desktop-home-to-contact.png | 95187 |
| desktop-services-to-contact.png | 95719 |
| mobile-home-to-contact.png | 51745 |
| mobile-services-to-contact.png | 51745 |
