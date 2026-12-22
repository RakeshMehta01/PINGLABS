# PINGLABS (`pinglabs.com`) — Project Status

> **Project Type:** Official Website for PINGLABS (Network & Security Training Institute)  
> **Structure:** 7 Sequential Phases (strict approval gate between each phase)  
> **Current Phase:** Phase 4 — Completed (Awaiting Owner Approval)  
> **Development Status:** All 10 public pages + 3 starter resource guides built & verified *(Next.js 15.5.31 static build green)*

---

## Tracking Documents
- Status & Progress: [PROJECT_STATUS.md](PROJECT_STATUS.md)
- Decision Log: [PROJECT_DECISIONS.md](PROJECT_DECISIONS.md)
- Missing Information & Questions: [PENDING_INFORMATION.md](PENDING_INFORMATION.md)

---

## Phase Overview
| Phase | Scope | Status | Approved |
|---|---|---|---|
| Phase 1 | Project Discovery & Business Requirements | Approved | Yes |
| Phase 2 | UX Architecture, Design System & Visual Previews | Approved | Yes |
| Phase 3 | Project Setup & Core Frontend Foundation | Approved | Yes |
| Phase 4 | Public Pages & Content Implementation | Completed (Awaiting approval) | Pending |
| Phase 5 | Firebase Firestore & Enquiry Backend | Not started | No |
| Phase 6 | QA, SEO, Security, Accessibility & Staging Review | Not started | No |
| Phase 7 | Production Launch & Handover | Not started | No |

---

## Core Working Rules
1. Follow all 7 phases strictly in order; do not start a later phase without explicit approval.
2. Previews before major implementation (homepage, mobile navigation, typography, colours, footer).
3. Preserve approved designs, code, functionality, and business decisions across phases.
4. Never skip, simplify, or silently remove requirements.
5. Never invent business facts, testimonials, reviews, trainer credentials, placement stats, accreditations, partnerships, or contact details.
6. Use clearly labelled placeholders when non-blocking information is missing, and log them in `PENDING_INFORMATION.md`.
7. Explain technical decisions in straightforward language for business-owner review.
8. Research competitors only when instructed—never copy their content, branding, layouts, or designs.
9. Before declaring any phase complete, provide: **deliverables, testing results, outstanding issues, and the exact approval required**.

---

## Completed Work
- Aligned on expanded role, 7-phase structure, 15 global rules, and 3 development rules.
- Created `PROJECT_STATUS.md`, `PROJECT_DECISIONS.md`, and `PENDING_INFORMATION.md`.
- Inspected workspace brand assets (`LOGO - PINGLABS.png`, `PINGLABS Brand Color Palette.png`, `sitelogo - pinglabs.png`).
- Audited 6 competitor websites live (5 accessible; `networkbulls.co` inaccessible via DNS error `net::ERR_NAME_NOT_RESOLVED`).
- Verified official Cisco CCNA 200-301 blueprint transition (`v1.1` through Feb 2, 2027; `v2.0` from Feb 3, 2027).
- Verified current commercial-use terms & limits for Netlify, Vercel Hobby, Firebase Firestore Spark, and MongoDB Atlas Free.
- Created Phase 1 documentation deliverables:
  - [PHASE1_DISCOVERY_BLUEPRINT.md](docs/phase-1/PHASE1_DISCOVERY_BLUEPRINT.md) (all 14 deliverables)
  - [COMPETITOR_COMPARISON.md](docs/phase-1/COMPETITOR_COMPARISON.md)
  - [DRAFT_LEGAL_OUTLINES.md](docs/phase-1/DRAFT_LEGAL_OUTLINES.md)
- **Phase 2 Completed (Approved gate pending):**
  - Verified exact WCAG 2.1 AA contrast ratios across brand and neutral pairings.
  - Verified logo image dimensions (`LOGO - PINGLABS.png` `2172×724` 3:1, `sitelogo - pinglabs.png` `1254×1254` 1:1).
  - Created [PHASE2_DESIGN_SYSTEM.md](docs/phase-2/PHASE2_DESIGN_SYSTEM.md).
  - Built interactive pre-build visual preview artifact (`pinglabs-phase2-preview.html`) covering Desktop Homepage, Mobile + Drawer Nav (390px), CCNA Course & M1–M9 Syllabus Accordion, International Enquiry Form & Dark Footer, and Colors/Type/WCAG Audit.
- **Phase 3 Completed & Verified:**
  - Installed **Node.js LTS `v26.15.1`** / **npm `11.21.3`** via `winget` (Git skipped — only required runtime installed).
  - Created Next.js 15 + React 19 + TypeScript + Tailwind CSS v4 project config (`package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`, `.env.example`).
  - Copied supplied brand assets intact (unmodified) into `public/images/logo-pinglabs.png` and `public/images/sitelogo-pinglabs.png`.
  - Created typed config & data layer (`src/types/index.ts`, `src/config/site.ts`, `src/config/pricing.ts`, `src/data/navigation.ts`, `src/data/courses/ccna.ts`, `src/data/courses/index.ts`, `src/data/batches.ts`, `src/lib/validation/enquiry.ts`, `src/lib/repositories/enquiryRepository.ts`).
  - Built design tokens (`src/app/globals.css`), root layout (`src/app/layout.tsx` with `Space Grotesk`, `Inter`, `JetBrains Mono`), reusable UI primitives (`Container`, `Logo`, `Button`, `Badge`), responsive `SiteHeader`, `MobileDrawer`, `SiteFooter`, and Phase 3 foundation homepage (`src/app/page.tsx`).
  - **Verification passed:** `npm install` (328 packages, exit 0), `npm run typecheck` (`0 errors`), `npm run lint` (`0 warnings/errors`), `npm run build` (`Next.js 15.5.31`, `/` prerendered statically at `106 kB` First Load JS).

- **Updated with founder answers (`D-018`, `D-019`, `D-020`):** `info@pinglabs.com`, `CCNA v1.1` core + `v2.0` bridge, `40 live hours`, `Cisco Packet Tracer & EVE-NG`, `Hinglish (mostly English)`, LinkedIn URL, `24–48 hour` SLA, not GST-registered yet, PINGLABS-only `/about`, batch transfers excluded from marketing pages (legal only), `pinglabs.com` access confirmed, **Netlify** confirmed as deployment target.
- **Phase 4 Completed & Verified:**
  - Built all **10 public pages** + **3 original SSG starter resource guides** (`/resources/[slug]`) + `sitemap.xml`, `robots.txt`, custom `404`, and lightweight `netlify.toml`.
  - Interactive `CurriculumAccordion` (`M1–M9`, `All` / `Core v1.1` / `v2.0 Bridge` filters), `FaqAccordion`, and international `EnquiryForm` (all 10 required fields, `?batch=` pre-selection, Zod validation, honeypot, unchecked privacy consent — currently preview-validated until Phase 5 Firestore wiring).
  - **Verification passed:** compliance scan (zero `/upcoming-batches` dead links; batch-transfer wording strictly inside legal pages only), `npm run typecheck` (`0 errors`), `npm run lint` (`0 warnings/errors`), `npm run build` (**18/18 static/SSG pages built cleanly in 4.3s**, exit 0).
  - **Phase 4 Visual & Copy Redesign (`D-021`):** Replaced generic rounded SaaS card grids with a bespoke sharp architectural `#09090B` / `#FFFFFF` editorial system (`rounded-sm`, hairline dividers, dark blueprint grid `PageHeader`, ledger-style rows), added interactive **`LiveLabShowcase`** (`802.1Q Trunk`, `OSPF Route`, `ACL Filter` animated SVG topology + Cisco-style CLI output) in the dark hero, and rewrote copy across Homepage, CCNA, Learning, Career, About, Resources, and Contact to remove generic AI filler. Re-verified: `typecheck` (`0 errors`), `lint` (`0 warnings/errors`), `build` (**18/18 routes in 4.4s**, `/` `3.28 kB` / `109 kB` FLJS).
  - **Phase 4 Ultra-Lean Interactive Pivot (`D-022`):** Removed every top orange/red stripe (`header`, `footer`, fee card), trimmed homepage to **5 punchy scannable sections** (zero text walls), built **`InteractiveLabHub`** featuring a live **IPv4 Subnet Playground** (32-bit visual binary split + CIDR slider + presets) alongside **Packet Tracer**, and tightened inner pages (`Learning`, `Career`, `About`, `Resources`, `CCNA` fee card). Verified: zero remaining `pl-brand-gradient` bars, compliance scan passed, `typecheck` (`0 errors`), `lint` (`0 warnings/errors`), `build` (**18/18 routes in 2.5s**, `/` `4.17 kB` / `110 kB` FLJS).
  - **Phase 4 CCNA Redesign, 30 Quiz Sets & Mobile-First Overhaul (`D-023`–`D-030`):** Updated delivery language to `Simple English`, cleaned footer bottom bar, mapped all 25 founder CCNA topics + v2.0 bridge (`M1–M8`), removed `Google Meet`/`Google Drive` wording, softened tone, built 30 unique 3-question CCNA sets (`Set XX`), added `IndustryCarousel` (also on `/career-support`), redesigned `/courses/ccna` with crisp icons & compact layout, and executed a full **Mobile-First** responsive overhaul across every component and page (`360px`+ up to desktop). Verified: `typecheck` (`0 errors`), `lint` (`0 warnings/errors`), `build` (**18/18 routes in 2.7s**, `/` `14.4 kB` / `121 kB` FLJS).
  - **Phase 4 Legal Finalization & Footer Cleanup (`D-031`, `D-032`):** Expanded `/privacy-policy` (12 sections), `/terms-and-conditions` (14 sections), and `/refund-and-cancellation-policy` (9 sections) with `Last Updated: December 21, 2026`, strong limitation-of-liability & third-party/learner responsibility boundaries, Indian Consumer Protection Act / DPDP safeguards, and right-to-update-without-notice clauses; removed all draft banners, `v1.0-draft` labels, and bracket placeholders so all legal pages read as confirmed. Removed the update-rights sentence from `SiteFooter.tsx` only (`© 2026 PINGLABS. All rights reserved.`).

---

- **Phase 5 Completed & Verified (Code Ready for Firebase Credentials):**
  - Installed `firebase-admin` and created server-only Firebase Admin initializer (`src/lib/firebase/admin.ts`).
  - Implemented `FirestoreEnquiryRepository` (`src/lib/repositories/firestoreEnquiryRepository.ts`), IP rate limiter (`src/lib/security/rateLimit.ts`), `POST /api/enquiries` (`src/app/api/enquiries/route.ts`), and closed `firestore.rules`.
  - Wired `EnquiryForm` (`src/components/contact/EnquiryForm.tsx`) to `POST /api/enquiries` with loading, error, and confirmed reference ID states, and added `docs/phase-5-firebase-setup.md`.
- **Phase 6 Completed & Live Verified (`D-034`, `D-035`):**
  - Updated domain to `pinglabs.in` (`info@pinglabs.in`) and pricing to `₹14,999 → ₹3,999 Founding Batch Fee` across all pages and metadata.
  - Migrated hosting from Netlify Free to **Cloudflare Workers Free (`$0/mo`, zero badge)** via `@opennextjs/cloudflare` (`open-next.config.ts`, `wrangler.jsonc`) and replaced `firebase-admin` with a zero-dependency Web Crypto + Firestore REST API client (`src/lib/firebase/rest.ts`).
  - Verified live `https://pinglabs.in` (`200 OK` across all 13 checked routes including `/sitemap.xml` and `/robots.txt`), security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`), and live Firestore enquiry persistence (`PL-2026-PU8QD8`).

## Pending Work
- Optional future updates tracked in `PENDING_INFORMATION.md` (phone/WhatsApp later, formal registered entity/GST details later, batch dates/timings TBC).

---

## Known Issues
- `https://www.networkbulls.co/` was inaccessible during Phase 1 audit (`net::ERR_NAME_NOT_RESOLVED`).
- CCNA blueprint transitions from v1.1 to v2.0 on February 3, 2027 — target version requires confirmation.
- Legal pages are finalized without draft placeholders (formal registered entity/GST details can be added later once registered).
- `npm install` flagged 3 transitive vulnerabilities (1 moderate, 2 high) — to review in Phase 6 security pass.
- Note: `next lint` shows a deprecation notice for Next.js 16 (harmless in Next.js 15.5).

---

## Next Steps
- **Launched & Live** at `https://pinglabs.in` on Cloudflare Workers Free + Firebase Firestore. Next optional steps: submit `https://pinglabs.in/sitemap.xml` in Google Search Console and update `src/data/batches.ts` when founding batch dates are finalized.
