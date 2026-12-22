# PINGLABS — Phase 2: UX Architecture & Design System Specification

> **Phase:** Phase 2 — UX Architecture, Design System & Visual Previews  
> **Date:** December 21, 2026  
> **Status:** Complete — Awaiting Owner Approval before Phase 3 (Next.js Setup)  
> **Interactive Visual Preview:** Open the Phase 2 Preview artifact (`pinglabs-phase2-preview.html`) delivered alongside this spec.

---

## 1. Visual Direction & Design Principles

Guided by Phase 1 findings and the official `PINGLABS Brand Color Palette.png`:

1. **80 / 15 / 5 Color Restraint:**
   - **~80–85% Neutral Surfaces:** Crisp white (`#FFFFFF`), warm off-white/slate (`#F7F7F8`), hairline borders (`#E4E4E7`), and intentional high-contrast black (`#0A0A0B`) for footer and select focus bands.
   - **~10–15% Structural Black & Ink:** Strong editorial hierarchy (`#000000` / `#111111` headings, `#4A4A52` secondary copy).
   - **~5% Brand Red/Orange Energy:** `#FF0000 → #FF7A00` reserved strictly for the supplied logo, accent lines, small decorative highlights, dark-mode accents, active states, and tested accessible button treatments.
2. **Zero-Clutter Engineering (Lessons from Competitor Audit):**
   - **No** auto-opening lead-capture popups or blocking modals.
   - **No** floating chat bots occluding mobile viewports.
   - **No** sticky phone icons overlapping form fields.
   - **No** seasonal garlands or artificial urgency countdown timers.
   - **Single-line desktop navbar** with zero wrapping at `1280px`.
   - **Exactly one `<h1>` per page**, placed above the fold in the hero.
   - **Honest empty/TBC states** (*"To be announced"*) instead of placeholder dates or fake numbers.
3. **Calm Technical Credibility:** Sharp-yet-approachable geometry inspired by the diagonal cuts in `LOGO - PINGLABS.png` — clean cards, generous whitespace, monospace technical metadata (exam code `200-301`, subnet/CLI references), and subtle elevation.

---

## 2. Supplied Logo Usage Rules

| Asset | Dimensions / Ratio | Approved Placement | Rules |
|---|---|---|---|
| `LOGO - PINGLABS.png` | `2172 × 724` (**3:1**) | Desktop header (`h-8`–`h-9` / ~`96–108px` wide min, `132–156px` preferred), Mobile header (`h-7` / ~`84–96px` wide), OG graphic, Print/docs | **Never redesign, distort, recolor, crop tight, or stretch.** Maintain aspect ratio (`object-contain`) and ≥ `12px` clear space around edges. |
| `sitelogo - pinglabs.png` | `1254 × 1254` (**1:1**) | Social profile avatar, About page brand-pillars showcase, secondary brand mark | Avoid tiny navbar sizes (`< 48px`) because the 4 pillar labels become illegible. |

> **Action Needed Before Phase 3 (Logged as `B-04`):** Both supplied PNGs currently sit on solid white backgrounds. For seamless header transparency and dark-footer (`#0A0A0B`) placement, provide **transparent-background PNG/SVG exports** (plus an optional white-`PING` dark-mode variant). Until supplied, placing `LOGO - PINGLABS.png` inside a crisp white surface container (e.g., white footer badge or clean white navbar) preserves 100% brand fidelity with zero visual seam.

---

## 3. Color Tokens & Verified WCAG 2.1 AA Contrast Audit

All ratios below were **mathematically calculated** against WCAG 2.1 relative luminance thresholds (`AA Normal Text >= 4.5:1`, `AA Large Text >= 3.0:1`).

### 3.1 Brand & Accessible Accent Tokens
| Token | Hex | Role | Safe Contrast Usage |
|---|---|---|---|
| `--pl-black` | `#000000` | Official Brand Black (`PING`) | **21.00:1** on `#FFFFFF` (`PASS AA`) |
| `--pl-red` | `#FF0000` | Official Brand Red (`LABS` start) | **4.00:1** on `#FFFFFF` (`LARGE ONLY` — icons, borders, decorative gradient, **never** small text) |
| `--pl-orange` | `#FF7A00` | Official Brand Orange (`LABS` end) | **2.61:1** on `#FFFFFF` (`FAIL` — **never** text on white, **never** white text on orange!); **7.57:1** on `#0A0A0B` (`PASS AA`); **8.04:1** w/ `#000000` text (`PASS AA`) |
| `--pl-gradient-brand` | `linear-gradient(90deg, #FF0000, #FF7A00)` | Official Brand Gradient | Top accent strips (2–4px), logo, dark-band glows, progress/divider lines, **not** behind white button labels |
| `--pl-red-accessible` | `#CC0000` | Accessible Text/UI Red (Light BG) | **5.89:1** on `#FFFFFF` (`PASS AA` — links, active tab text, inline error states) |
| `--pl-orange-accessible` | `#C25400` | Accessible Text/UI Orange (Light BG) | **4.60:1** on `#FFFFFF` (`PASS AA` — eyebrow labels, badges) |
| `--pl-cta-gradient` | `linear-gradient(90deg, #CC0000, #B34700)` | Primary CTA Button Fill w/ `#FFFFFF` text | **5.89:1 → 5.50:1** (`PASS AA` across entire button!) |
| `--pl-red-dark-ui` | `#FF4D4D` | Soft Red Accent on Dark BG (`#0A0A0B`) | **6.05:1** on `#0A0A0B` (`PASS AA`) |

### 3.2 Neutral Surface & Ink Tokens
| Token | Hex | Ratio vs Primary Surface | Status | Usage |
|---|---|---|---|---|
| `--surface-page` | `#FFFFFF` | — | Base | Main page background, header, cards |
| `--surface-subtle` | `#F7F7F8` | — | Base | Alternating bands, subtle callouts, input backgrounds |
| `--surface-dark` | `#0A0A0B` | — | Base | Footer, high-contrast visual bands (e.g., honest ethics callout or CTA strip) |
| `--border-default` | `#E4E4E7` | — | UI | Card borders, dividers, form inputs |
| `--border-strong` | `#D4D4D8` | — | UI | Hover states, table headers |
| `--ink-primary` | `#111111` | **18.88:1** on `#FFFFFF` / **17.64:1** on `#F7F7F8` | `PASS AA` | Headings, key labels |
| `--ink-secondary` | `#4A4A52` | **8.78:1** on `#FFFFFF` | `PASS AA` | Body copy, descriptions |
| `--ink-muted` | `#666670` | **5.68:1** on `#FFFFFF` | `PASS AA` | Captions, hints, metadata |
| `--ink-on-dark` | `#FFFFFF` | **19.79:1** on `#0A0A0B` | `PASS AA` | Dark-band headings |
| `--ink-on-dark-muted` | `#A1A1AA` | **7.72:1** on `#0A0A0B` | `PASS AA` | Footer links & secondary text |

### 3.3 Semantic Status Tokens (Non-Intrusive)
- **Confirmed / Included / Success:** `#166534` text on `#F0FDF4` surface (`border: #BBF7D0`)
- **Pending / TBC / Neutral Notice:** `#3F3F46` text on `#F4F4F5` surface (`border: #D4D4D8`)
- **Excluded / Error / Required:** `#B80000` (`6.91:1` on white) text on `#FEF2F2` surface (`border: #FECACA`)
- **Blueprint Tag (`v2.0` / Highlight):** `#000000` text on `#FFF4EB` surface with `#B34700` border/dot

---

## 4. Typography System (`Proposed`)

Selected for **geometric precision matching `LOGO - PINGLABS.png`**, excellent readability for technical content, and crisp Google Font loading via `next/font/google` (zero layout shift, self-hosted automatically by Next.js):

- **Display / Headings:** **`Space Grotesk`** (weights `500`, `600`, `700`) — sharp modern geometric character with strong technical personality.
- **Body / UI:** **`Inter`** (weights `400`, `500`, `600`, `700`) — exceptionally legible on both desktop and small mobile screens, tabular numerals (`tabular-nums`) for pricing (`₹3,999`) and codes.
- **Technical / Metadata Mono:** **`JetBrains Mono`** (weights `400`, `500`) — used sparingly for exam codes (`200-301`), module tags (`M1`–`M9`), and reference IDs (`PL-2026-000142`).

### Responsive Type Scale
| Role | Desktop (`≥ 1024px`) | Mobile (`< 640px`) | Weight / Line Height / Tracking |
|---|---|---|---|
| Hero `<h1>` | `3.5rem` (`56px`) | `2.125rem` (`34px`) | `700` / `1.08` / `-0.025em` |
| Page Title `<h1>` (inner) | `2.75rem` (`44px`) | `1.875rem` (`30px`) | `700` / `1.12` / `-0.02em` |
| Section `<h2>` | `2rem` (`32px`) | `1.5rem` (`24px`) | `600` / `1.2` / `-0.015em` |
| Card Heading `<h3>` | `1.25rem` (`20px`) | `1.125rem` (`18px`) | `600` / `1.3` / `-0.01em` |
| Lead / Subheadline | `1.125rem` (`18px`) | `1rem` (`16px`) | `400` / `1.6` |
| Body Copy | `1rem` (`16px`) | `0.9375rem` (`15px`) | `400` / `1.65` (max width `68ch`) |
| UI / Nav / Button | `0.875rem` (`14px`) | `0.875rem` (`14px`) | `500–600` / `1.2` |
| Micro / Badge / Eyebrow | `0.75rem` (`12px`) min | `0.75rem` (`12px`) min | `600` / `1.3` / `+0.06em` uppercase |

*(Hard rule: never render readable body/label text below `12px`.)*

---

## 5. Layout, Grid, Spacing & Motion

- **Max Container Width:** `max-w-7xl` (`1280px`) with fluid horizontal padding (`px-4 sm:px-6 lg:px-8`).
- **Breakpoints:** Mobile `< 640px` | Tablet `640px–1023px` | Desktop `1024px–1279px` | Wide `≥ 1280px`.
- **Section Rhythm:** `py-16 md:py-24` generous vertical breathing room alternating `#FFFFFF` and `#F7F7F8`, anchored by `#0A0A0B` footer.
- **Border Radius:** Consistent subtle-sharp system — buttons `rounded-lg` (`8px`), inputs `rounded-lg` (`8px`), cards `rounded-2xl` (`16px`), pills `rounded-full`.
- **Elevation:** Minimalist flat-with-hairline (`border border-[#E4E4E7]`) + soft hover lift (`hover:shadow-md transition-shadow`). Avoid heavy drop shadows or cluttered gradients.
- **Motion:** Respect `prefers-reduced-motion`; subtle 150–250ms transitions on accordion expand, hover borders, and mobile drawer slide-in. **No** distracting falling snow, bouncing icons, or blinking text.

---

## 6. Core Component Specs (Mapping to Phase 3 & 4)

### 6.1 Header & Mobile Navigation Drawer
- **Desktop (`≥ 1024px`):** Sticky top (`h-18` / `72px`), solid `#FFFFFF/95` backdrop blur + `1px` bottom hairline `#E4E4E7`.
  - Left: `LOGO - PINGLABS.png` (`3:1`, height `34px`, width `102px` min / `120–136px` comfortable).
  - Center: 6 concise single-line links (`whitespace-nowrap shrink-0`): `CCNA Training`, `Learning`, `Career Support`, `Batches`, `Resources`, `About`.
  - Right: Primary CTA `Enquire Now` (`#CC0000 → #B34700` w/ white text, **or** crisp `#000000` solid pill on hover shift — both shown in preview for your pick!).
  - *Note:* Zero wrapping guaranteed at `1024px` and `1280px`.
- **Mobile (`< 1024px`):** Height `64px`; logo left + hamburger icon button right (`44×44px` tap target).
  - Opens a full-height clean white right-side slide-in drawer with `aria-expanded`, `Esc`-to-close, focus trap, 6 nav links, legal quick-links, and full-width `Enquire Now` CTA. **No bottom sticky clutter bar.**

### 6.2 Buttons & Links
- **Primary CTA:** `bg-gradient-to-r from-[#CC0000] to-[#B34700]` + `#FFFFFF` text (≥ 5.5:1 AA contrast), `px-5 py-3 rounded-lg font-semibold`. Focus ring: `2px solid #000000` with `2px` offset.
- **Alternative Primary (Dark Editorial):** Solid `#000000` bg + `#FFFFFF` text + subtle `#FF0000 → #FF7A00` underline/glow on hover.
- **Secondary CTA:** White bg, `1px solid #D4D4D8`, `#111111` text, hover border `#111111`.
- **Text Link:** `#CC0000` (5.89:1) with underline on hover + arrow icon.

### 6.3 CCNA Course Snapshot Card & Fee Box
- Displays `CCNA 200-301` badge (independent prep), blueprint status pill (`[v1.1 / v2.0 TBC]`), founding-batch price **`₹3,999`** (`tabular-nums`), explicit badges: **`Full payment at once`**, **`No instalments`**, **`Exam voucher not included`**, and TBC notice for duration/hours/dates (`To be announced`).

### 6.4 Curriculum Accordion (`M1`–`M9`)
- Clean single-column expandable cards; left mono tag (`M1`), bold module title, blueprint filter pill (`Shared` / `v1.1` / `v2.0`), right `+`/`−` icon (`44px` tap row), keyboard Enter/Space support, original concise bullet points inside.

### 6.5 International Enquiry Form
- Two-column desktop layout (stacked single column on mobile `360px+`):
  - Row 1: Full Name | Email Address
  - Row 2: Country (searchable select, default `India` — **clearly labeled, light bg `#FFFFFF` / dark text `#111111`**, avoiding GuiNet's contrast bug!) | Phone Input Group (Calling Code dropdown `+91`, `+971`, `+44`, `+1`, `+65`, etc. + Phone Number input accepting international lengths `6–15 digits`)
  - Row 3: Educational / Professional Background | Preferred Batch (`Weekday` / `Weekend` segmented radio cards — URL-preselectable via `?batch=`)
  - Row 4: Course Interest (pre-selected `Cisco CCNA`, scalable dropdown)
  - Row 5: Message / Question (textarea, char counter `0 / 1500`)
  - Row 6: **Unchecked-by-default** explicit checkbox linking to `/privacy-policy`
  - Hidden honeypot field (invisible to real users, traps basic bots)
  - Notice below submit button: *"We never ask for payment card, bank, or UPI details on this form."*
  - Clear inline validation + disabled loading button + Reference ID confirmation state (`PL-2026-XXXXXX`).

### 6.6 Global Footer (`#0A0A0B`)
- 2px top brand accent gradient bar (`#FF0000 → #FF7A00`) tying visually back to `LABS`.
- 4-column desktop grid (1–2 columns mobile):
  1. **Brand column:** `LOGO - PINGLABS.png` in a clean white rounded lockup card (until dark-bg variant is supplied) + concise tagline + independent training provider note.
  2. **Training:** CCNA Training, Learning Experience, Career Support, Upcoming Batches, Resources.
  3. **PINGLABS:** About PINGLABS, Contact / Enquiry *(social links omitted until verified URLs supplied)*.
  4. **Legal:** Privacy Policy, Terms & Conditions, Refund & Cancellation Policy.
- Bottom bar: `© [Current Year] PINGLABS. All rights reserved.` + honest trademark notice (*"Cisco and CCNA are trademarks of Cisco Systems, Inc. PINGLABS is an independent training provider."*).

---

## 7. Homepage Section Flow (Previewed Wireframe Structure)

1. **Header** (sticky clean white, 6 links + `Enquire Now`)
2. **Hero** — Left: Eyebrow (`Live Online · India & Worldwide`), `<h1>` *"Understand Networks. Build Real Skills."*, concise value subheadline, `Enquire Now` + `Explore CCNA Training` CTAs. Right: Clean technical card showing CCNA Founding Batch snapshot (`₹3,999`, live Google Meet + Drive, *independent prep*, *TBC schedule*).
3. **Who It's For** — Balanced 5-card grid (`College Students`, `Fresh Graduates`, `Working IT Professionals`, `Career Changers`, `International Learners`).
4. **Why PINGLABS** — 4 concise honest pillars (Concept-First, Practical Hands-On, Transparent Pricing, Direct Founder-Led Teaching — **zero fake counters**).
5. **How Live Online Training Works** — 4-step horizontal flow (`01 Live Classes via Google Meet` → `02 Hands-On Labs & Demos` → `03 Assignments & Mock Tests` → `04 Drive Recordings & Access`).
6. **Practical Skills Covered (Preview)** — Clean 6-item domain preview linking to `/courses/ccna` interactive `M1`–`M9` accordion.
7. **Honest Career Support Band (`#0A0A0B` dark contrast band)** — Two-column contrast: *"What We Provide"* (mock interviews, guidance, readiness-based recommendations) vs. *"What We Never Promise"* (no job guarantee, no placement guarantee, no Cisco exam voucher).
8. **Future Course Roadmap** — Subtle 4-pillar preview mirroring `sitelogo - pinglabs.png` (`Networking` active · `Cybersecurity`, `Cloud Computing`, `IT Infrastructure` tagged *Planned / Future*).
9. **FAQ Preview + Final Enquiry CTA** — 4 honest FAQs + clean calm call-to-action pointing to `/contact`.
10. **Footer** (`#0A0A0B` with 2px red→orange top border).

---

## 8. Key Design Decisions for Owner Review (Before Phase 3)

1. **Primary CTA Button Style:** Confirm preference between **Accessible Red→Orange Gradient (`#CC0000 → #B34700` w/ white text)** vs. **Solid Jet Black (`#000000` w/ red-orange hover accent)** (both previewed interactively in the side-pane artifact!).
2. **Typography Pairing:** Approve **`Space Grotesk` + `Inter` + `JetBrains Mono`** (or request an alternative like `Plus Jakarta Sans` / `Poppins`).
3. **Header Link Labels:** Confirm concise 6-link desktop menu (`CCNA Training`, `Learning`, `Career Support`, `Batches`, `Resources`, `About` + `Enquire Now`).
4. **Dark-Contrast Career Band:** Confirm alternating white/gray sections with one focused `#0A0A0B` ethics/career callout + `#0A0A0B` footer.
5. **Pending Blocking Inputs Needed Before Content Lock:** Still awaiting `B-01` (CCNA v1.1 vs v2.0), `B-02` (email/phone visibility), `B-03` (founder bio/photo), `B-04` (transparent logo export), `B-05` (legal entity/GST), `B-06` (Netlify Free vs Personal), `B-07` (Grievance Officer).
