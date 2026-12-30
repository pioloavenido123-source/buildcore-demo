# SPEC.md — Buildcore Portfolio Demo

> AI-facing distilled requirements. Living document — update as scope changes.
> Foundation record: written during Stage 1 (project initialization). Stage status lives in `vault/sprint/`.

## Overview

**Buildcore** is a fictional premium general contractor headquartered in Austin, Texas, created by Piolo as a portfolio demo. Its purpose is to convincingly demonstrate professional visual design, responsive frontend engineering, interactive project showcases, and illustrative construction estimation — with full-stack lead/content management as later staged work.

Nothing about the "company" is real. Transparency is a hard requirement, not a styling choice: a persistent **Portfolio Demo** disclosure is visible on every page, the footer carries a fictional-company notice, all showcased projects are labeled **Sample Project**, and all pricing/estimates are labeled **Illustrative**.

## Goals

1. A polished, working demo website with finished content — reads as a real premium contractor's site at a glance.
2. Functional navigation and interactions: client-side routing, interactive project showcases, an interactive estimator.
3. Premium visual execution: carbon/orange/warm-concrete palette, strong typography, architectural photography, restrained motion.
4. Transparent fictional status everywhere (disclosure, footer notice, sample labeling, illustrative labeling).
5. Independently verified desktop **and** mobile behavior (screenshot evidence, not prose claims).
6. Runnable locally from a clean checkout with standard tooling (`pnpm install && pnpm dev`).

## Non-Goals

- No actual contractor services, real quotes, or contracting of any kind.
- No customer email delivery — forms never send anything.
- No payments.
- No real personal data — names, addresses, and leads in demo content are invented.
- No public deployment, DNS/tunnel/Caddy changes, or pushing without separate infrastructure approval.
- No SEO/analytics/production-hosting concerns in Stage 1.
- Stage 1 explicitly excludes: admin CMS, lead management, visitor workflows (later stages — tracked in `vault/sprint/backlog/`, not silently discarded).

## User Stories

- **As a portfolio visitor**, I can browse a polished, responsive Buildcore site with working navigation, so the demo feels like a real premium contractor's website.
- **As a portfolio visitor**, I can explore interactive sample-project showcases, each labeled "Sample Project", so I always know the content is demo material.
- **As a portfolio visitor**, I can use an interactive construction estimator whose results are visibly labeled "Illustrative only — not a quote".
- **As a reviewer of Piolo's portfolio**, I can run the demo locally and verify desktop and mobile behavior from committed screenshot evidence.
- *(Later stage)* **As the site owner (Piolo)**, I can manage showcase/estimator content in an admin interface with resettable demo data.
- *(Later stage)* **As a demo visitor**, I can submit a lead that is captured to an isolated, resettable store and never emailed anywhere.

## Constraints

- **Transparency (hard):** persistent Portfolio Demo disclosure on every page; footer fictional-company notice; every project labeled "Sample Project"; every price/estimate labeled "Illustrative".
- **Brand:** carbon `#171717`, orange `#F56322`, warm concrete `#F5F4F0`. Strong typography, architectural photography, restrained motion (CSS-first; no heavy animation libraries without a new decision).
- **Imagery:** no AI image generation unless the user explicitly asks. Licensed imagery only, with per-image source/attribution recorded in `vault/ai/docs/imagery-sources.md` (created when imagery lands).
- **Boundaries:** all work stays inside this project directory. Never touch DNS, Cloudflare, Caddy, tunnels, other projects, or shared infrastructure. Dev server binds `127.0.0.1` only, never `0.0.0.0`.
- **Data:** client-side only in Stage 1 — no backend, no database, no external services.
- **No real integrations:** no email, no payments, no analytics, no third-party form backends.

## Stack

Proposed — to be confirmed/recorded by `vault/ai/decisions/adr-001-architecture.md`:

- **Vite 8** + `@vitejs/plugin-react` (dev server + production build)
- **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** via `@tailwindcss/vite`; design tokens in CSS `@theme` (no `tailwind.config.js`)
- **react-router v7**, declarative mode (`react-router` package, `BrowserRouter`)
- **pnpm** as package manager
- Dev port **5190** (`127.0.0.1:5190` — 5173/5174 are reserved for Zimmy staging per server topology; 5190 verified free and unreserved)

## Staged Scope

| Stage | Scope | Status |
|-------|-------|--------|
| 1 — Foundation | git repo, AGENTS.md, SPEC.md, design foundation, ADR-001, runnable scaffold (router + tokens + disclosure pattern), staged backlog, dev-setup audit | **this run** |
| 2 — Brand & Home | hero, brand typography system, home page composition, imagery sourcing with attribution registry | backlog |
| 3 — Projects | interactive sample-project showcase, project detail pages with sample labeling | backlog |
| 4 — Estimator & Services | illustrative estimator (client-side, labeled), services section | backlog |
| 5 — Content & Polish | about/contact with non-sending forms, responsive + motion polish, accessibility pass, desktop/mobile screenshot verification | backlog |
| Later | admin CMS, isolated resettable visitor/lead workflows, deployment (each requires its own ADR + infrastructure approval) | backlog, deferred |

## Open Questions & Assumptions

- **Assumption:** fictional brand details (address, phone number, team names) may be invented as clearly fictional content; no real personal data. *Not blocking.*
- **Assumption:** imagery sourcing is deferred to Stage 2 as a licensed-stock task with attribution records; placeholder stages use typography/color only. *Not blocking.*
- **Assumption:** estimator math is illustrative client-side arithmetic with visible disclaimers — no real pricing data. *Not blocking.*
- **Open (Stage 1, resolved by ADR-001):** exact stack confirmation with alternatives considered.
- **Open (later stages):** backend choice for admin/lead management — new ADR required when that stage starts.
- **Open (later stages):** deployment target — requires infrastructure approval before any public URL exists.
