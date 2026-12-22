# PINGLABS — Phase 1: Project Discovery & Business Requirements Blueprint

> **Domain:** `pinglabs.com`  
> **Phase:** Phase 1 — Research, Planning & Documentation Only *(No production code written)*  
> **Date:** December 21, 2026  
> **Approval Gate:** Phase 2 must **not** begin until explicit owner approval of Phase 1.

### Status Tag Legend
Every requirement and decision in this document is explicitly tagged:
- **`Confirmed`** — Explicitly approved/provided by the founder or verified from supplied workspace assets.
- **`Proposed`** — Recommended approach awaiting owner review/approval.
- **`Pending confirmation`** — Missing business input or open decision that cannot be finalized yet.
- **`Not in the initial scope`** — Explicitly excluded from Version 1 / initial launch.

---

## Deliverable 1 — PINGLABS Business & Brand Brief

### 1.1 Business Overview
| Attribute | Detail | Status |
|---|---|---|
| Business Name | **PINGLABS** | `Confirmed` |
| Website Domain | `pinglabs.com` | `Confirmed` |
| Category | Network and Security Training Institute | `Confirmed` |
| Business Model | Live online technical training for students and working professionals in India and internationally | `Confirmed` |
| Initial Course Offering | Cisco CCNA training (exam prep & practical skills — independent provider) | `Confirmed` |
| Future Direction | Additional networking, cybersecurity, cloud computing, and IT infrastructure courses (architecture must scale cleanly) | `Confirmed` |
| Operating Team | Founder currently manages the business and teaches the course (no additional trainers or employees) | `Confirmed` |
| Live Delivery Stack | Google Meet (live classes) + Google Drive (class recordings) | `Confirmed` |
| Recording Access | Lifetime access to completed course recordings *after course completion*, subject to clearly stated access policy | `Confirmed` |
| Batch Options Intended | Both Weekday and Weekend batch options | `Confirmed` |
| Schedule Specifics | Exact class days, timings, time zone, start dates, course duration, and total live hours | `Pending confirmation` |
| Founding-Batch Fee | **₹3,999** — full payment at once; **no instalment option / no instalment plans** | `Confirmed` |
| Price Configurability | Fee must be configurable in data/config so it can be updated easily later | `Confirmed` |
| Future Pricing | Not established; no future prices may be presented as confirmed | `Confirmed` |
| Payment Gateway | None selected or configured yet (no payment URLs, QR codes, bank details, or UPI IDs published) | `Pending confirmation` |
| Cisco Exam Voucher | **Not included** unless explicitly confirmed later | `Confirmed` |
| Official Accreditation | Independent training institute — **must not** claim official Cisco accreditation/authorization | `Confirmed` |
| Job / Placement Claims | Career guidance, mock interviews, and potential recommendations only — **never** promise jobs, placement, or guaranteed interviews | `Confirmed` |

### 1.2 Brand Positioning & Voice
- **Positioning (`Confirmed`):**
  - Professional and technically credible.
  - Practical, career-oriented education.
  - Accessible to beginners as well as experienced professionals.
  - Modern, transparent, and student-focused.
  - Focused on *understanding concepts and building real technical skills*, not merely memorizing exam answers.
- **Proposed Hero Direction (`Proposed`):** *"Understand Networks. Build Real Skills."*
- **Tone of Voice (`Proposed`):** Clear, calm, honest, technically precise without unnecessary jargon, anti-hyperbole. Avoid countdown timers, fake seat scarcity, exclamation-heavy sales banners, and unverified claims.

### 1.3 Brand Identity, Supplied Assets & Visual System
Verified directly from the supplied workspace files:
- **Primary Wordmark (`Confirmed`):** `LOGO - PINGLABS.png` — Horizontal sharp geometric display wordmark: `PING` in solid `#000000` black, `LABS` in horizontal red-to-orange gradient (`#FF0000` → `#FF7A00`). **Must not be redesigned, replaced, or distorted.**
- **Color Palette Spec (`Confirmed`):** `PINGLABS Brand Color Palette.png`
  - **Black:** `#000000` (`RGB: 0, 0, 0`) — `PING` primary text (strength, trust, professionalism)
  - **Red:** `#FF0000` (`RGB: 255, 0, 0`)
  - **Orange:** `#FF7A00` (`RGB: 255, 122, 0`)
  - **LABS Gradient:** `#FF0000` → `#FF7A00` (innovation, energy, growth)
- **Circular Brand Emblem (`Confirmed`):** `sitelogo - pinglabs.png` — Circular badge variant featuring the `PINGLABS` wordmark, red-orange swoosh, router/signal icon, and four future-aligned domain pillars: **Networking**, **Cybersecurity**, **Cloud Computing**, **IT Training**. (Note: use the clean horizontal `LOGO - PINGLABS.png` for the navbar; the circular badge is best suited for social/OG profile graphics, favicons, or secondary brand showcase due to fine label text.)
- **Color Usage Strategy (`Confirmed` + `Proposed` ratios):**
  - Keep ~80–85% of every page in crisp neutral surfaces (`#FFFFFF`, `#F7F7F8`, `#0A0A0A`–`#141416` for intentional high-contrast bands/footer) with high-contrast charcoal/black body text (`#111111` / `#4A4A4F`).
  - Use **Red/Orange** and the **`#FF0000` → `#FF7A00` gradient** sparingly (~10–15%) for primary CTA buttons, subtle highlight strokes, active tabs, icons, and key numerals.
  - Note on WCAG Contrast (`Proposed`): Pure `#FF7A00` or `#FF0000` text on white can fail WCAG AA contrast for small body text; reserve the gradient for large display accents, buttons with high-contrast labels, borders, and icon strokes — verify exact ratios during Phase 2 design preview.
- **Asset Prep Flag (`Pending confirmation`):** Supplied PNGs are high-resolution raster files on solid white backgrounds. Transparent-background PNG/SVG exports of `LOGO - PINGLABS.png` (plus an inverted white-`PING` version if placed on a dark footer) should be requested or carefully prepared *without altering the logo artwork*.

---

## Deliverable 2 — Competitor Research & Comparison

Full audit report: **[COMPETITOR_COMPARISON.md](COMPETITOR_COMPARISON.md)**

### Summary of Findings (`Confirmed` from live Dec 21, 2026 audit)
- **5 of 6 competitor sites were accessible and audited live** (desktop 1280×800 + mobile 390×844): `pynetlabs.com`, `cciehub.in`, `aimnxt.org`, `nwkings.com`, `guinett.com`.
- **1 of 6 was inaccessible:** `https://www.networkbulls.co/` returned **`net::ERR_NAME_NOT_RESOLVED`** (DNS failure). Nothing was fabricated for it.
- **Key Market Observations:**
  1. **Pricing opacity vs. bundling:** PyNet Labs and AimNxt hide CCNA fees behind sales popups/forms; Network Kings offers best-in-class transparency & checkout (`₹72,000` GST-incl.) but bundles CCNA into a high-ticket Master Program; CCIE Hub (`₹9,440`) and GuiNet (`₹5,999` recorded) show standalone pricing.
  2. **Credibility & QA gaps:** Multiple sites suffer from inflated claims (*"100% placement"*, *"10x more students"*), contradictory enrollment counts (`7K` vs `75K` vs `20K`), copy-paste errors (CCNP copy on CCNA page), JS console errors, typos, and broken URLs.
  3. **Mobile UX defects:** 3 of 5 accessible sites had severe mobile occlusion (chat bots covering 55–100% of screen, sticky phone buttons covering form fields, clipped avatars).
  4. **CCNA v2.0 momentum:** Both PyNet Labs and AimNxt already reference the upcoming **Cisco CCNA 200-301 v2.0** blueprint (effective **February 3, 2027**).
  5. **India-only phone assumptions:** Most lead forms assume 10-digit `+91` numbers, creating friction for international learners.

### PINGLABS Differentiation Opportunities (`Proposed`)
1. **Radical fee & policy transparency:** Founding-batch price **₹3,999** upfront, clear payment rule (full payment, no instalments), clear exam-voucher exclusion, no sales-call gatekeeping.
2. **Honest, verifiable tone:** Direct founder-led teaching, zero inflated counters or fake placement guarantees, clear recording-access terms.
3. **Calm, zero-clutter mobile-first UI:** No blocking popups, no auto-opening chat overlays, zero console errors, refined black/white + red-orange brand restraint.
4. **Focused standalone CCNA with modular v1.1 → v2.0 readiness:** Clear entry point for beginners and working pros without forcing a ₹72K multi-cert bundle.
5. **Global-first enquiry UX:** Country calling code selector, international phone format, and Country field built in from Day 1.

---

## Deliverable 3 — Target Audience Analysis

The site must serve all **5 audiences** simultaneously — balancing beginner accessibility with technical credibility (`Confirmed`).

| Segment | Profile & Context | Primary Goals | Key Objections / Fears | Messaging That Resonates | Primary CTA |
|---|---|---|---|---|---|
| **1. College Students** | B.Tech/BCA/B.Sc IT/CS/ECE students (mostly India, some global); limited budget & no prior networking work experience. | Build real fundamentals beyond university theory; stand out for internships/entry-level roles; prepare for CCNA. | *"Will this be too advanced?"* *"Can I manage with college classes?"* *"Is ₹3,999 worth it?"* | Plain-language explanations + hands-on labs; weekday/weekend batch flexibility; transparent ₹3,999 founding fee. | View CCNA Syllabus / Enquire |
| **2. Fresh Graduates** | Recent grads seeking first IT/NOC/Desktop/Network Support role; overwhelmed by job boards and exam-dump sites. | Gain practical troubleshooting confidence, interview readiness, and a structured roadmap into IT networking. | *"Will I actually learn practical skills or just slides?"* *"Do you guarantee a job?"* | Honest career support (mock interviews, guidance, readiness-based recommendations — no fake promises); hands-on practice & assessments. | Explore Learning Experience / Enquire |
| **3. Working IT Professionals** | Helpdesk, system admin, desktop support, cloud/DevOps beginners wanting stronger core networking skills. | Fill foundational gaps (subnetting, VLANs, routing, ACLs, troubleshooting) to perform better and grow internally. | *"Is it too slow/basic?"* *"Will recordings cover missed classes?"* | Concept depth + real troubleshooting; Google Drive lifetime recordings after completion; weekend/after-work options (when confirmed). | Review Curriculum / Check Batches |
| **4. Career Changers** | Non-IT or adjacent-tech professionals pivoting into networking, cybersecurity, or IT infrastructure. | A clear, structured, low-risk starting point taught patiently from fundamentals upward. | *"Do I need a CS degree or coding?"* *"Am I switching too late?"* | Zero-judgment beginner-friendly structure; clear prerequisites; step-by-step progression from OSI/IP basics to routing & security. | Understand How It Works / Enquire |
| **5. International Learners** | Learners outside India (Middle East, Southeast Asia, Europe, Africa, Americas) seeking affordable live online English training. | High-value live interactive instruction with recorded backups and transparent pricing/communication. | *"Does the time zone work?"* *"Is the form only for India?"* *"How do I pay internationally?"* | International calling code & country support; clear global currency/payment-confirmation notice; Google Meet/Drive accessibility; exact timezone disclosure once confirmed. | Enquire for International Batch Info |

---

## Deliverable 4 — Website Sitemap

### 4.1 Initial Public Pages (`Confirmed` — 11 pages)

```text
pinglabs.com/
├── /                                (1) Homepage
├── /courses/ccna                    (2) CCNA Training / Course Details  [scalable: /courses/[slug] for future courses]
│   └── (/courses)                   [Optional future Course Catalog hub — Proposed once 2+ courses exist; redirect or show CCNA + "Coming Soon" roadmap?]
├── /learning-experience             (3) Learning Experience
├── /career-support                  (4) Career Support
├── /about                           (5) About PINGLABS
├── /upcoming-batches                (6) Upcoming Batches  [REMOVED from initial launch per D-017 — batch info integrated into /courses/ccna & /contact]
├── /resources                       (7) Resources  [scalable: /resources/[slug] for future articles/guides]
├── /contact                         (8) Contact / Enquiry
├── /privacy-policy                  (9) Privacy Policy
├── /terms-and-conditions            (10) Terms and Conditions
└── /refund-and-cancellation-policy  (11) Refund and Cancellation Policy
```

### 4.2 Navigation & Information Architecture (`Proposed`)
- **Primary Desktop Header (6 concise items + 1 primary CTA button — single-line, zero wrapping):**
  - Left: `PINGLABS` horizontal logo (`LOGO - PINGLABS.png`) → `/`
  - Center/Right Nav: `CCNA Training` (`/courses/ccna`), `Learning Experience` (`/learning-experience`), `Career Support` (`/career-support`), `Upcoming Batches` (`/upcoming-batches`), `Resources` (`/resources`), `About` (`/about`)
  - Primary Action Button: `Enquire Now` (`/contact`) — red-to-orange accent pill/button
- **Future Scalability:** When a 2nd course launches (e.g., Cybersecurity / Cloud / Network Security), `CCNA Training` upgrades cleanly to a `Courses` dropdown powered by the same `/courses/[slug]` template and data registry — no layout rewrite needed.
- **Mobile Header (390px+):** Logo on left + hamburger toggle on right; clean full-height slide/drawer menu listing all primary links + prominent `Enquire Now` button. **No auto-opening popups or overlapping chat widgets.**
- **Footer Structure (4 clean columns on deep black `#0A0A0A` surface):**
  1. Brand summary + PINGLABS wordmark (pending dark-bg logo variant) + independent provider disclaimer
  2. Training links (`CCNA Training`, `Learning Experience`, `Career Support`, `Upcoming Batches`, `Resources`)
  3. Institute links (`About PINGLABS`, `Contact / Enquiry`, verified social links `[PENDING]`)
  4. Legal links (`Privacy Policy`, `Terms and Conditions`, `Refund and Cancellation Policy`) + dynamic copyright `© [Year] PINGLABS` + concise Cisco trademark notice

### 4.3 Out of Scope for Navigation (`Not in the initial scope`)
- Student Login / LMS Portal
- Public Admin Dashboard
- Shopping Cart / Checkout / Payment Links (until payment gateway is selected)
- Live Chat / AI Chatbot widgets (avoid mobile occlusion; keep contact clean)

---

## Deliverable 5 — Page-by-Page Content Requirements & CCNA Curriculum

### 5.1 Official Cisco CCNA Blueprint Research (`CRITICAL TIMING FINDING`)

> [!IMPORTANT]
> **Active Blueprint Transition — Verify Target Version Before Launch**  
> As of **December 21, 2026**:
> - **CCNA 200-301 v1.1** (released **August 20, 2024**) is active **through February 2, 2027**.
> - **CCNA 200-301 v2.0** (announced **May 20, 2026**) takes effect on **February 3, 2027** (6 weeks away!).
> - Both use exam code **200-301** (120 minutes, 3-year validity, ~$300 USD official Cisco exam fee paid separately to Pearson VUE — verify current fee before publishing).
> - **Key Changes in v2.0:** Reorganized from **6 domains → 5 domains**; stronger focus on practical *troubleshooting/diagnostics*, packet/CLI output analysis, **OSPFv3**, **VRRP**, **Storm Control**, **IPv6 RA Guard**, **SFTP/SCP**, and **AI in Network Operations**; removed/streamlined **QoS**, **NTP**, **TFTP/FTP**, **Puppet/Chef**, and explicit **REST API/JSON** objectives.
> - **Official Source:** Cisco Learning Network — `https://learningnetwork.cisco.com/` (exact PDF sub-objectives must be cross-checked line by line before publishing final syllabus copy).

#### Modular Curriculum Structure (`Proposed` — Supports v1.1 AND Seamless v2.0 Alignment)
All descriptions must be **100% original** (never copied from Cisco copyrighted docs/diagrams).

| Module | Title | Core Original Topics Covered | v1.1 Mapping | v2.0 Mapping (Feb 3, 2027+) |
|---|---|---|---|---|
| **M1** | **Networking Foundations & Architectures** | Role of routers, L2/L3 switches, firewalls, APs, controllers & endpoints; 2-tier/3-tier/spine-leaf/SOHO/cloud topologies; copper & fiber cabling, PoE, interface/cable fault diagnosis; OSI & TCP/IP models; TCP vs UDP; virtualization (hypervisors, VMs, containers) | 1.0 Network Fundamentals (20%) | 1.0 Network Infrastructure & Connectivity (25%) |
| **M2** | **IPv4 & IPv6 Addressing and Subnetting** | Binary/hex basics; IPv4 public/private, VLSM/CIDR subnetting; IPv6 address types, prefix sizing, EUI-64; client OS IP settings & reachability checks (Windows/macOS/Linux) | 1.0 Network Fundamentals (20%) | 1.0 Network Infrastructure & Connectivity (25%) |
| **M3** | **Ethernet Switching & Network Access** | Ethernet switching logic, MAC tables; VLANs across switches, 802.1Q trunking, inter-VLAN routing & SVIs; Spanning Tree Protocol (PVST+/RSTP, root/loop/BPDU guard); EtherChannel (LACP) | 2.0 Network Access (20%) | 2.0 Switching & Network Access (25%) |
| **M4** | **Wireless Networking Fundamentals** | RF/wireless principles, bands & channels, interference; AP/WLC architectures & roaming; SSID setup; wireless security (WPA2/WPA3) | 2.0 Network Access (20%) | 1.0 & 2.0 (merged wireless topics) |
| **M5** | **IP Connectivity & Routing** | Routing table interpretation, longest match, administrative distance; IPv4 & IPv6 static/default/floating routes; single-area OSPFv2 (adjacencies, DR/BDR, area 0); FHRP/HSRP concepts; *(v2.0 addition: OSPFv3 basics, VRRP)* | 3.0 IP Connectivity (25%) | 3.0 IP Routing (20%) |
| **M6** | **IP & Network Services** | DHCP (client/server/relay), DNS operations & records, NAT/PAT, SNMP, Syslog, SSH; *(v1.1 only: NTP, QoS basics, TFTP/FTP — tag as legacy/optional for v2.0)*; *(v2.0 addition: SFTP/SCP)* | 4.0 IP Services (10%) | 4.0 Network Services & Security (20%) |
| **M7** | **Security Fundamentals & Device Hardening** | Threats, vulnerabilities & mitigation; defense-in-depth, zero trust, VPN/IPsec concepts; device access hardening (lines, passwords, local AAA, TACACS+/RADIUS); L2 security (port security, DHCP snooping, DAI; *v2.0: storm control, IPv6 RA Guard*); standard & extended IPv4/IPv6 ACLs | 5.0 Security Fundamentals (15%) | 4.0 Network Services & Security (20%) |
| **M8** | **Automation, Programmability & Modern Operations** | Controller-based networking & SDN (SD-Access, SD-WAN concepts); Ansible overview; monitoring/telemetry; *(v1.1 focus: REST APIs, JSON, Puppet/Chef)*; *(v2.0 focus: AI/generative & agentic AI outputs, safe prompting, verifying AI recommendations)* | 6.0 Automation & Programmability (10%) | 5.0 AI, Network Operations & Management (10%) |
| **M9** | **End-to-End Troubleshooting & Lab Integration** | Structured troubleshooting methodology; reading `show` outputs & basic packet captures; diagnosing real fault scenarios across L1–L7; mock test walkthroughs *(PINGLABS practical capstone)* | Cross-domain skill | Core emphasis across all 5 domains |

> **Curriculum Configurability (`Proposed`):** Store each module and objective in structured JSON/TypeScript data with a `blueprintTag: "v1.1" | "v2.0" | "both"` field so the website can clearly label v1.1-only, v2.0-only, and shared topics — and flip smoothly once the founder confirms the target version!

---

### 5.2 Page-by-Page Content Requirements (All 11 Pages)

| # | Page / Route | Core Purpose | Required Sections & Content | Status |
|---|---|---|---|---|
| **1** | **Homepage** (`/`) | Communicate identity, audience fit, practical value, live format, and clear next step without clutter. | 1. Hero (`"Understand Networks. Build Real Skills."`, concise subheadline, `Enquire Now` + `Explore CCNA Training` CTAs)<br>2. Who It's For (5 audience cards: Students, Freshers, Working IT Pros, Career Changers, Global Learners)<br>3. Why PINGLABS (concept-first, hands-on, honest, transparent — no fake stats)<br>4. Featured Course Card: Cisco CCNA (`₹3,999` founding-batch fee, configurable, *"Exam voucher not included"*, full payment / no instalments)<br>5. How Live Online Training Works (Google Meet → Hands-On Labs → Assessments → Google Drive Recordings)<br>6. Practical Skills Snapshot (core pillars from M1–M9)<br>7. Future Roadmap Preview (Networking → Cybersecurity → Cloud → IT Infra, marked *"Planned / Future"*)<br>8. Honest Career Support Summary (clearly *not* guaranteed placement)<br>9. FAQ Preview + Clean Final Enquiry CTA | `Confirmed` scope; `Proposed` section order |
| **2** | **CCNA Training** (`/courses/ccna`) | Complete transparent course breakdown for decision-making. | 1. Course Hero (overview, audience fit, mode: Live Online via Google Meet, blueprint version badge `[PENDING v1.1 vs v2.0]`)<br>2. At-a-Glance Specs (fee: **₹3,999** configurable; payment: full payment, no instalments; duration/hours/dates: **`[To be announced]`**; voucher: **Not included**)<br>3. What You Will Learn (outcomes focused on understanding & troubleshooting)<br>4. Interactive Module Accordion (M1–M9 above, version-tagged)<br>5. Practical Labs, Assignments, Assessments & Mock Tests<br>6. Recording-Access Policy Summary (lifetime access to completed recordings after completion)<br>7. Who Should Join & Prerequisites (beginner-friendly)<br>8. Independent Provider & Cisco Exam Info Notice (200-301 separate official exam)<br>9. Course FAQs + Direct Enquiry CTA | `Confirmed` scope; `Pending confirmation` duration/v1.1 vs v2.0 |
| **3** | **Learning Experience** (`/learning-experience`) | Show *how* students actually learn — addressing the "slides vs. real skills" objection. | 1. Live Interactive Classes (Google Meet workflow, Q&A, concept-first teaching)<br>2. Practical Demonstrations & Hands-On Lab Exercises (exact lab tools `[PENDING: e.g., Packet Tracer / GNS3 / EVE-NG?]`)<br>3. Assignments, Assessments & CCNA Mock Tests<br>4. Recordings & Revision (Google Drive sharing + clear access policy summary)<br>5. Technical Readiness Requirements (internet, laptop/PC specs `[PENDING]`)<br>6. Sample Weekly Learning Rhythm *(without inventing exact days/hours)* | `Confirmed` features; `Pending confirmation` lab tooling/specs |
| **4** | **Career Support** (`/career-support`) | Clearly explain real career value *without* violating anti-guarantee ethics. | 1. What We *Do* Provide: Technical mock interview preparation, career guidance, readiness feedback, potential candidate recommendations to companies *only when technically ready and a suitable opportunity exists*<br>2. What We *Do Not* Promise (callout box): **No job guarantee, no placement guarantee, no guaranteed interviews, no implied company partnerships, no Cisco exam voucher**<br>3. Relevant Entry/Growth Role Types (conceptual industry roles CCNA skills map to: Network Support, NOC, Junior Network Admin, IT Infra Support — framed as *skill alignment*, not promised outcomes)<br>4. How Mock Interviews & Readiness Assessment Work *(high level)*<br>5. CTA to Enquire | `Confirmed` rules; `Proposed` layout |
| **5** | **About PINGLABS** (`/about`) | Build authentic founder-led trust. | 1. Mission & Why PINGLABS Exists (understanding concepts > memorizing dumps)<br>2. Brand Vision (starting with CCNA; expanding thoughtfully into networking, cybersecurity, cloud, IT infra)<br>3. Founder & Instructor Section *(solo founder currently manages & teaches — bio, photo, real credentials `[PENDING]`; zero invented staff)*<br>4. Our Commitments / Transparency Pledge (no fake reviews, no inflated numbers, honest pricing & disclaimers)<br>5. Circular Brand Emblem showcase (Networking · Cybersecurity · Cloud Computing · IT Training) | `Confirmed` solo founder; `Pending confirmation` founder bio/photo/creds |
| **6** | **Upcoming Batches** (`/upcoming-batches`) | Give honest batch status and let learners register interest for Weekday or Weekend. | 1. Batch Schedule Table/Cards (Weekday & Weekend cards driven by configurable data)<br>2. Current Honest Status: `[Dates, days, timings, time zone & duration to be announced — register interest below]` — **no fabricated dates or seat-scarcity counters**<br>3. Founding-Batch Fee Box (`₹3,999`, full payment, no instalments, configurable)<br>4. How Enrolment Works (Enquire → Confirm schedule & seat → Official payment instructions when ready → Google Meet/Drive onboarding)<br>5. Weekday vs. Weekend Interest Selector linking to `/contact?batch=weekday` or `?batch=weekend` | `Confirmed` rules; `Pending confirmation` actual schedule |
| **7** | **Resources** (`/resources`) | Provide beginner-friendly educational value & organic SEO foundation (future-scalable). | 1. Resource Hub Intro (honest beginner-to-pro guides, no spam)<br>2. Initial Planned Categories (`Proposed`): CCNA Roadmap & Exam Guide (v1.1 vs v2.0), Networking Fundamentals Explainers, Lab Setup Guides, Career & Interview Prep Notes<br>3. Empty/Launch-Ready State: Publish 2–4 original starter articles in Phase 4/5 (or clean "Coming Soon" placeholders if deferred — never copy competitor articles)<br>4. Subtle CTA linking to CCNA Training / Enquiry | `Confirmed` page; `Proposed` categories |
| **8** | **Contact / Enquiry** (`/contact`) | Reliable, international-friendly lead capture stored in Firestore. | 1. Clean Enquiry Form with **all 10 required fields** (see FRD Deliverable 7)<br>2. Direct Contact Block (`[OFFICIAL_EMAIL]`, `[PHONE/WHATSAPP_IF_ANY]`, `[TIME_ZONE_RESPONSE_HOURS]` — placeholders until confirmed)<br>3. What Happens Next (3-step honest expectation setting — e.g., reply SLA `[PENDING]`)<br>4. Link to Privacy Policy & quick FAQ<br>5. Notice: *"No payment details are requested on this form."* | `Confirmed` form fields; `Pending confirmation` contact info |
| **9** | **Privacy Policy** (`/privacy-policy`) | Legal transparency & DPDP Act 2023 / Rules 2025 readiness. | Full outline in **[DRAFT_LEGAL_OUTLINES.md](DRAFT_LEGAL_OUTLINES.md)** — watermarked for legal review before launch. | `Pending confirmation` (legal review) |
| **10** | **Terms & Conditions** (`/terms-and-conditions`) | Service scope, payment rules, recording policy, IP, disclaimers. | Full outline in **[DRAFT_LEGAL_OUTLINES.md](DRAFT_LEGAL_OUTLINES.md)** — watermarked for legal review before launch. | `Pending confirmation` (legal review) |
| **11** | **Refund & Cancellation Policy** (`/refund-and-cancellation-policy`) | Full-payment & non-refundable voluntary cancellation rule w/ consumer law safeguard. | Full outline in **[DRAFT_LEGAL_OUTLINES.md](DRAFT_LEGAL_OUTLINES.md)** — watermarked for legal review before launch. | `Pending confirmation` (legal review) |

---

## Deliverable 6 — Proposed User Journeys

1. **College Student (Beginner Discovery → Enquiry)**
   - Lands on `/` via search/social → Reads hero + *"Who It's For"* (sees College Students) → Clicks `Explore CCNA Training` → Checks M1–M9 syllabus & `₹3,999` fee → Visits `/learning-experience` (confirms beginner-friendly pace) → Clicks `Enquire Now` → Submits form (Weekday/Weekend, Student background) → Sees confirmation screen.
2. **Fresh Graduate (Outcome Check → Trust → Enquiry)**
   - Lands on `/courses/ccna` → Scrolls to Career Support link → Visits `/career-support` → Appreciates honest *no fake job guarantee* stance + mock interview focus → Checks `/about` (reads founder teaching approach) → Checks `/upcoming-batches` → Submits enquiry on `/contact`.
3. **Working IT Professional (Depth Verification → Weekend Interest)**
   - Lands on `/resources` or `/courses/ccna` → Scans routing/switching/security/automation modules → Checks recording policy on `/learning-experience` (wants Drive backup for missed workdays) → Visits `/upcoming-batches` → Clicks `Express Interest: Weekend Batch` → Pre-selects `Weekend` on `/contact?batch=weekend` → Submits.
4. **Career Changer (Clarity & Reassurance → Enquiry)**
   - Lands on `/` → Reads *"No hype, concept-first"* positioning → Visits `/about` → Reads `/courses/ccna` prerequisites & FAQs → Checks `/refund-and-cancellation-policy` & `/terms-and-conditions` for transparency → Submits question via `/contact` message field.
5. **International Learner (Global Compatibility → Enquiry)**
   - Lands on `/` or `/courses/ccna` via Google search → Checks Live Online via Google Meet + Drive recordings → Checks `/upcoming-batches` (notes time zone TBC) → Opens `/contact` → Selects non-India **Country**, picks matching **Country calling code** (e.g., `+971`, `+44`, `+1`, `+65`), enters local phone number, asks about batch timezone & international payment options → Submits with privacy consent.

---

## Deliverable 7 — Functional Requirements Document (FRD)

| ID | Requirement | Details | Status |
|---|---|---|---|
| **FR-01** | Public Responsive Pages | Render all 11 required public pages cleanly across mobile (360px+), tablet (768px+), and desktop (1280px–1920px). | `Confirmed` |
| **FR-02** | Multi-Course Scalable Architecture | Course pages powered by typed data schema (`/courses/[slug]`); initial launch contains CCNA only, adding future courses requires only adding data + assets. | `Confirmed` |
| **FR-03** | Configurable Pricing, Duration & Batch Data | Single centralized config/data source for founding-batch fee (`₹3,999`), currency label, instalment flag (`false`), duration (`null`/TBC), live hours (`null`/TBC), start dates (`null`/TBC), timings/timezone (`null`/TBC), and active CCNA blueprint version (`v1.1` / `v2.0`). | `Confirmed` |
| **FR-04** | Conditional Unconfirmed-Data Display | If duration, hours, start date, or timings are unset/null, UI gracefully displays honest TBC labels (e.g., *"To be announced"*) instead of invented numbers or broken strings. | `Confirmed` |
| **FR-05** | Original Brand Presentation | Render `LOGO - PINGLABS.png` undistorted with proper aspect ratio and alt text; apply `#000000`, `#FF0000`, `#FF7A00` palette consistently with neutral backgrounds. | `Confirmed` |
| **FR-06** | International Contact / Enquiry Form | Collect all **10 required inputs**:<br>1. Full name (required)<br>2. Email address (required, RFC validation)<br>3. Country calling code (required searchable selector covering India `+91` + global ITU codes)<br>4. Phone number (required, international digits validation — **no 10-digit India-only lock**)<br>5. Country (required dropdown, India + global list)<br>6. Educational or professional background (required select/text, e.g., College Student, Fresh Graduate, Working IT Professional, Career Changer, Other)<br>7. Preferred batch: `Weekday` or `Weekend` (required radio/select; URL pre-select support `?batch=weekday|weekend`)<br>8. Course interest: `CCNA` (required, default `CCNA`, schema-ready for future courses)<br>9. Message or question (optional/bounded length, e.g., max 1,500 chars)<br>10. Explicit **unchecked-by-default** consent checkbox linking to `/privacy-policy` | `Confirmed` |
| **FR-07** | Enquiry Submission Persistence | Server-validated API route writes validated enquiry document to **Firebase Firestore** with server timestamp, status (`new`), source page, consent version, and unique reference ID. | `Confirmed` |
| **FR-08** | Inline Form UX & Error States | Accessible client + server validation, clear field-level errors, loading/disabled submit state (prevent double-submit), success confirmation displaying enquiry reference ID, graceful fallback error message if Firestore write fails. | `Proposed` |
| **FR-09** | Bot / Spam Protection | Hidden honeypot field + lightweight rate limiting + optional privacy-friendly challenge (e.g., Cloudflare Turnstile — only if spam arises) on the enquiry API route. | `Proposed` |
| **FR-10** | Curriculum Interactive Accordion | Expandable/collapsible CCNA modules (M1–M9) with keyboard accessibility, optional blueprint filter (`Shared` / `v1.1` / `v2.0`), and original topic descriptions. | `Proposed` |
| **FR-11** | Founder Notification on New Enquiry | Phase 1 launch: Founder views enquiries directly in **Firebase Console**. Optional future enhancement: email notification webhook (e.g., Resend/Brevo) once email provider is chosen. | `Confirmed` (Console first); `Proposed` (email later) |
| **FR-12** | Resources Listing & Article Template | Modular `/resources` hub + `/resources/[slug]` markdown/MDX-ready template for future SEO articles. | `Proposed` |
| **FR-13** | Analytics Hook | Privacy-respecting lightweight analytics (e.g., Plausible / Umami / GA4 — founder to choose) wired cleanly behind config flag without blocking render. | `Pending confirmation` |
| **FR-14** | Online Payment Gateway / Checkout | Integration (e.g., Razorpay / Stripe / Cashfree) once business entity, banking, and tax setup are finalized. | `Not in the initial scope` |
| **FR-15** | Student Portal / LMS | Authenticated student login, video hosting inside site, quiz engine, progress tracking. | `Not in the initial scope` |
| **FR-16** | Public Admin Dashboard | Custom web dashboard for managing enquiries/courses. Founder uses Firebase Console initially. | `Not in the initial scope` |
| **FR-17** | Automated Chatbot / Blocking Popups | Excluded intentionally to preserve clean UX and mobile performance. | `Not in the initial scope` |

---

## Deliverable 8 — Technical Architecture Proposal

### 8.1 Recommended Stack (`Confirmed` preferences + `Proposed` implementation details)

```mermaid
flowchart LR
    U["Learners (India & Global)"] -->|HTTPS| CDN["Netlify CDN & Edge"]
    CDN --> NEXT["Next.js (App Router) + React + TypeScript + Tailwind CSS"]
    NEXT -->|Static/SSG Pages| CFG["Typed Content & Config Files (courses, batches, pricing, SEO)"]
    U -->|POST /api/enquiries| API["Next.js Route Handler (Server Validation + Honeypot + Rate Limit)"]
    API -->|Firebase Admin SDK| FS["Cloud Firestore (enquiries collection — write-only server)"]
    FOUNDER["Founder"] -->|Google Auth| FBC["Firebase Console (Review Enquiries)"]
    FS -.-> FBC
```

| Layer | Choice | Rationale | Status |
|---|---|---|---|
| **Framework** | **Next.js (App Router)** | Fast SSG/ISR for SEO pages, clean `/courses/[slug]` & `/resources/[slug]` scaling, built-in Metadata/Sitemap/Image APIs, server route handlers for secure form writes. | `Confirmed` (preferred) |
| **UI Library & Language** | **React + TypeScript** | Strict typing across course config, batch config, and enquiry payloads prevents silent bugs/typos. | `Confirmed` (preferred) |
| **Styling** | **Tailwind CSS** | Lightweight utility-first CSS, zero bloated UI framework overhead, easy design-token enforcement (`#000000`, `#FF0000`, `#FF7A00`). | `Confirmed` (preferred) |
| **Content Layer** | **Typed Local Data Files** (`/src/data/*.ts` + MDX for resources) | Zero CMS cost, version-controlled in Git, instant editing of fee/duration/batches/modules, portable to any host. | `Proposed` |
| **Database** | **Firebase Firestore** | Minimal ops, zero server maintenance, native Firebase Console UI for founder to inspect/filter enquiries immediately without building an admin panel. | `Confirmed` (preferred) |
| **Hosting** | **Netlify** (primary recommendation) | Permits commercial use on Free plan; zero-config Next.js 13.5+ OpenNext adapter; clean upgrade path. | `Proposed` (verify at launch) |
| **Portability** | Standard Next.js + server-side `EnquiryRepository` interface | Avoid Netlify-proprietary APIs in core app code (e.g., use Next.js route handler, not Netlify Forms) so migrating to Cloudflare, DigitalOcean, Railway, or Vercel Pro later takes minimal effort. | `Proposed` |

### 8.2 Verified Hosting & Database Commercial-Use Comparison (Dec 2026)

> [!IMPORTANT]
> Terms and pricing change periodically — re-verify on official pricing pages immediately before production deployment.

| Platform / Tier | Commercial Use Permitted? | Key Limits (Verified Dec 2026) | Cost / Hard-Stop Behavior | Suitability for PINGLABS |
|---|---|---|---|---|
| **Netlify Free** | **YES** | **300 credits/mo** (unified pool: ~15 credits/prod deploy, ~20 credits/GB bandwidth, ~2 credits/10k req, ~10 credits/GB-hr compute) | **$0/mo**; **hard stop** (site pauses until next cycle if exhausted — no surprise bills). Next.js 13.5+ via OpenNext adapter (minor edge/rewrite nuances). | **Good initial launch option** if deploys are batched carefully (~20 prod deploys eats 300 credits alone! Keep preview deploys on branches, which are free). |
| **Netlify Personal** | **YES** | **1,000 credits/mo** + 7-day analytics + priority support | **~$9/mo** (auto-recharge optional) | **Recommended low-cost upgrade** once live traffic or frequent edits begin. |
| **Netlify Pro** | **YES** | **3,000+ credits/mo**, unlimited seats, 30-day analytics | **$20+/mo** | Future growth tier if team/traffic scales. |
| **Vercel Hobby** | **NO — Prohibited** | Personal / non-commercial projects only per Vercel ToS | $0/mo (violation risk: suspension/restriction) | **NOT suitable** for PINGLABS commercial website. (Requires Vercel Pro if chosen later.) |
| **Firebase Firestore Spark** | **YES** | **1 GiB storage**, **50,000 reads/day**, **20,000 writes/day**, **20,000 deletes/day**, 10 GiB/mo egress | **$0/mo**; hard stop at daily cap; no Cloud Functions/PITR/backups/TTL on Spark. | **Ideal for initial launch** — even 100 enquiries/day is 0.5% of write quota! Manual CSV/JSON export recommended periodically. |
| **Firebase Firestore Blaze** | **YES** | Same free baseline + pay-as-you-go overage + PITR/backups | Pay-as-you-go (set budget alert!) | Upgrade only when automated backups, Cloud Functions (email alerts), or scale are needed. |
| **MongoDB Atlas Free (M0)** | **YES** | 512 MB storage, shared compute, 500 connections, **pauses after 30 days of zero activity**, no backups/SLA | $0/mo | Viable alternative, **not recommended** over Firestore here because PINGLABS benefits from Firebase Console + zero inactivity-pause risk. |

> [!WARNING]
> **Critical Netlify Credit Tip:** At 15 credits per production deploy on Netlify Free, pushing 15–20 tiny edits straight to `main` in one month will pause `pinglabs.com`. Always preview changes on **branch/preview deploys (0 credits)** and merge to production only in deliberate batches — or budget **~$9/mo for Netlify Personal**.

### 8.3 High-Level Project Portability Rules (`Proposed`)
- Never couple UI components directly to Firebase SDK calls — isolate database writes behind `src/lib/repositories/enquiryRepository.ts` (so swapping Firestore ↔ MongoDB/Postgres later is a single-file change).
- Use standard Next.js `app/api/enquiries/route.ts` rather than vendor-specific form handlers (`data-netlify="true"`), keeping hosting fully portable.
- Keep `next.config` free of Netlify-only rewrites; verify SSR/ISR compatibility during Phase 6 staging.

---

## Deliverable 9 — Database & Enquiry Workflow Proposal

### 9.1 Firestore Collection Design (`Proposed`)

Initial launch needs **only one collection**: `enquiries` (no unnecessary complexity, no student accounts collection yet).

```json
{
  "referenceId": "PL-2026-000142",
  "fullName": "Example Learner",
  "email": "learner@example.com",
  "countryCode": "+91",
  "phoneNumber": "9876543210",
  "phoneE164": "+919876543210",
  "country": "IN",
  "background": "working_it_professional",
  "preferredBatch": "weekend",
  "courseInterest": "ccna",
  "message": "Interested in upcoming weekend batch timings and time zone.",
  "consentAccepted": true,
  "consentTimestamp": "<Firestore Server Timestamp>",
  "consentPolicyVersion": "v1.0-draft",
  "sourcePage": "/courses/ccna",
  "status": "new",
  "internalNotes": "",
  "createdAt": "<Firestore Server Timestamp>",
  "updatedAt": "<Firestore Server Timestamp>"
}
```

#### Field Notes
- `status` enum (managed manually by founder in Firebase Console): `new` → `contacted` → `interested` → `enrolled` | `closed` | `spam`.
- `courseInterest`: string slug (`"ccna"` initially) — naturally accepts future courses (`"network-security"`, `"cloud-fundamentals"`, etc.).
- `phoneE164`: normalized value built server-side for consistent international dialing/WhatsApp/SMS follow-up.
- **Zero payment fields** (no card, bank, UPI, or UTR fields in initial launch).
- **Recommended Indexes:** Composite index on `(status ASC, createdAt DESC)` and `(preferredBatch ASC, createdAt DESC)` for quick filtering in Firebase Console.

### 9.2 Configurable Content Architecture (Non-DB, Git-Managed) (`Proposed`)
Instead of putting course/pricing data into Firestore (which costs reads and risks accidental breakage on Spark), store configuration in typed source files:
- `src/config/site.ts` — brand name, domain, contact placeholders, social links, feature flags.
- `src/config/pricing.ts` — `{ ccna: { foundingFeeINR: 3999, displayCurrency: "INR", fullPaymentOnly: true, instalmentsAllowed: false, examVoucherIncluded: false, label: "Founding Batch Fee" } }`.
- `src/data/courses/ccna.ts` — overview, outcomes, blueprint version (`v1.1` / `v2.0` / `both`), M1–M9 modules, FAQs.
- `src/data/batches.ts` — weekday/weekend batch records with nullable fields (`startDate: null`, `days: null`, `timing: null`, `timeZone: null`, `duration: null`, `liveHours: null`).

*(Future evolution: If PINGLABS later grows to 5+ courses or non-developer editors, migrate `courses` and `batches` to a headless CMS or Firestore without changing page components.)*

### 9.3 Enquiry Operational Workflow (Launch Phase)

```mermaid
flowchart TD
    A["Learner submits /contact form"] --> B["Server validates schema, consent, honeypot & rate limit"]
    B -->|Invalid| C["Return 400 with field-level errors"]
    B -->|Valid| D["Server writes to Firestore enquiries (status: new)"]
    D --> E["Show confirmation + Reference ID (no auto-payment)"]
    E --> F["Founder checks Firebase Console daily (bookmark filtered view)"]
    F --> G["Founder replies manually via email/phone/preferred channel"]
    G --> H["Founder updates status: contacted / enrolled / closed"]
    H -.->|Later Phase| I["Optional email notification / payment link workflow"]
```

---

## Deliverable 10 — SEO Strategy (`Proposed`)

### 10.1 Positioning & Keyword Themes (India + International)
Avoid spammy city-stuffing (`"Best CCNA institute in X, Y, Z"`) since PINGLABS is **live online globally**. Focus on intent-driven, high-trust queries:
- **Primary Course Keywords:** `live online CCNA training`, `CCNA 200-301 online course India`, `CCNA training for beginners`, `practical CCNA course live classes`, `CCNA 200-301 v2.0 syllabus` *(once target confirmed)*.
- **Audience-Specific Long-Tail:** `CCNA course for working professionals`, `CCNA online classes weekend batch`, `CCNA fundamentals for college students`, `CCNA career transition networking`.
- **Resource / Informational Keywords (Future `/resources`):** `how to prepare for CCNA 200-301`, `IPv4 subnetting guide for beginners`, `CCNA v1.1 vs v2.0 differences`, `VLAN and trunking explained simply`, `OSPF basics for CCNA`, `CCNA interview questions and concepts`.

### 10.2 Technical SEO Checklist
- Clean semantic HTML5 hierarchy: **exactly one `<h1>` per page** in the hero (unlike AimNxt/CCIE Hub bugs).
- Unique `<title>` (50–60 chars) and `<meta name="description">` (145–160 chars) per page.
- Dynamic `sitemap.xml` and `robots.txt` via Next.js App Router metadata routes.
- Canonical URLs pointing strictly to `https://pinglabs.com/...` (enforce `www` → apex or vice versa).
- Open Graph & Twitter Card metadata using clean `1200×630` branded share image.
- Optimized images (`next/image`, WebP/AVIF, explicit width/height, descriptive `alt` text — zero placeholder names).
- Performance targets: Lighthouse Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95; Core Web Vitals green on mobile.
- **Structured Data (JSON-LD — Honest Fields Only!):**
  - `Organization` (name, url, logo — *only* include verified social/contact details).
  - `Course` on `/courses/ccna` (`name`, `description`, `provider`, `courseMode: "online"`, `offers` with `₹3,999 INR` — **do NOT** add fake `AggregateRating` or fake reviews!).
  - `FAQPage` on `/courses/ccna` where real visible FAQs appear.
  - `BreadcrumbList` across inner pages.

### 10.3 Zero-Fabrication SEO Rule (`Confirmed`)
- **No** fake Google review ratings in schema markup.
- **No** copied blog posts or Cisco copyrighted diagrams.
- **No** keyword-stuffed hidden footer text or door-way city pages.

---

## Deliverable 11 — Security & Privacy Requirements

### 11.1 Application & Infrastructure Security
| Requirement | Control | Status |
|---|---|---|
| **Firestore Access Control** | Lock Firestore client rules to **`allow read, write: if false;`** completely! All writes go **exclusively** through server-side Next.js API route using **Firebase Admin SDK** service account credentials. Founder accesses data only via authenticated Firebase Console IAM. | `Proposed` (strongly recommended) |
| **Secret Management** | Store Firebase service account credentials (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) in Netlify encrypted environment variables only — **never** committed to Git, never prefixed with `NEXT_PUBLIC_`. | `Confirmed` (best practice) |
| **Input Validation & Sanitization** | Strict `zod` schema validation on both client and server (types, lengths, email format, allowed enum values for `batch`, `courseInterest`, `countryCode`, `consent === true`). Reject unexpected extra fields. | `Proposed` |
| **Spam & Abuse Defense** | Server-checked honeypot field, request body size cap, basic per-IP/time-window rate limiting on `/api/enquiries`, optional Turnstile verification if bot volume grows. | `Proposed` |
| **HTTP Security Headers** | Configure `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`), and tailored `Content-Security-Policy`. | `Proposed` |
| **Dependency Hygiene** | Regular `npm audit`, pinned lockfile, minimal third-party scripts (avoid heavy tracker bloat). | `Proposed` |
| **Backups** | Note: Firestore Spark has **no** automated backups/PITR. Establish a lightweight periodic manual export routine (monthly/bi-weekly) or upgrade to Blaze when active enrolment volume justifies it. | `Proposed` |
| **Data Minimization** | Do **not** collect sensitive personal data (Aadhaar/PAN, DOB, address, payment card/UPI info, passwords) on the enquiry form. | `Confirmed` |

### 11.2 Privacy & Legal Compliance Requirements
- **Explicit Consent:** Unchecked checkbox requiring affirmative opt-in to `/privacy-policy` before form submission (per DPDP Act 2023, DPDP Rules 2025, and Consumer Protection E-Commerce Rules 2020 Rule 4(9)).
- **Consent Audit Trail:** Save `consentAccepted`, `consentTimestamp`, and `consentPolicyVersion` inside every Firestore enquiry record.
- **Data Region Selection:** Select an India Firestore region (e.g., `asia-south1` Mumbai) when creating the Firebase project to keep Indian learner data locally hosted and fast — verify availability before creation (`Pending confirmation`).
- **Pre-Purchase Transparency:** Disclose `₹3,999` fee, no-instalment rule, exam-voucher exclusion, recording-access policy, and refund/cancellation policy clearly before any enrolment/payment step.
- **Grievance Redressal Readiness:** Reserve placeholder fields for Grievance Officer contact (48-hour acknowledgement / 30-day resolution SLA under Indian E-Commerce Rules).
- **Legal Review Gate:** Privacy Policy, Terms & Conditions, and Refund & Cancellation Policy **must** be reviewed by qualified legal counsel before public launch.

---

## Deliverable 12 — Consolidated List of Missing Business Information

Also tracked in living document **[PENDING_INFORMATION.md](../../PENDING_INFORMATION.md)**.

### A. Blocking Decisions (Required Before Phase 2 / Launch Content Lock)
| ID | Item | Why Needed | Status |
|---|---|---|---|
| **B-01** | **Target CCNA Blueprint Version** (`v1.1` vs `v2.0` effective Feb 3, 2027) | Locks exact syllabus modules, badges & exam guide (critical since v1.1 retires Feb 2, 2027). | `Pending confirmation` |
| **B-02** | **Official Contact Email & Phone/WhatsApp** (and whether phone/WhatsApp should be public or form-only) | Needed for `/contact`, footer, and legal policies. | `Pending confirmation` |
| **B-03** | **Founder Bio, Display Name, Photo & Verified Credentials** | Needed for authentic `/about` page (solo founder). | `Pending confirmation` |
| **B-04** | **Transparent / High-Res Logo Variants** (`LOGO - PINGLABS.png` SVG/transparent PNG + optional white-`PING` dark-bg version) | Avoid white-box seams on header/footer. | `Pending confirmation` |
| **B-05** | **Legal Entity Details** (Entity name/sole proprietorship, registered address, governing jurisdiction city/state, GST status/tax inclusivity for ₹3,999) | Mandatory for legal policies, footer & pricing disclosure. | `Pending confirmation` |
| **B-06** | **Hosting Tier & Domain Registrar Access** (Confirm Netlify Free vs Personal ~$9/mo; confirm DNS access for `pinglabs.com`) | Needed for deployment phase. | `Pending confirmation` |
| **B-07** | **Grievance Officer / Privacy Contact Details** | Required by Consumer Protection E-Commerce Rules 2020 & DPDP Act 2023. | `Pending confirmation` |

### B. Non-Blocking / Pre-Batch Details (Can Use Honest TBC Placeholders Initially)
| ID | Item | Notes / Current Safe Handling |
|---|---|---|
| **NB-01** | Exact batch start dates, class days, timings & primary time zone | Show *"To be announced"* until confirmed. |
| **NB-02** | Confirmed course duration & total live training hours (10-week / 50-hour was **proposal only**) | Do **not** publish until confirmed. |
| **NB-03** | Lab tools used for hands-on exercises (e.g., Packet Tracer, GNS3, EVE-NG, real gear?) & learner device specs | Describe generically as *"guided practical networking labs"* until confirmed. |
| **NB-04** | Batch size cap (if any) & live session language (English only, or bilingual?) | Keep neutral until confirmed. |
| **NB-05** | International pricing/currency & payment method/gateway selection | Keep ₹3,999 INR founding batch price + *"Payment gateway not configured yet; details shared upon enrolment confirmation."* |
| **NB-06** | Batch-transfer/deferral policy & exact definition of "lifetime recording access" | Flagged inside Draft Legal Outlines for founder + legal review. |
| **NB-07** | Social media profile URLs (YouTube, LinkedIn, Instagram, X, Telegram, etc.) | Omit icons until verified URLs exist (never use dead `#` links). |
| **NB-08** | Firebase project ownership, Firestore region (`asia-south1`?), & backup cadence | Decide before Phase 4 backend setup. |
| **NB-09** | Analytics preference (none at launch / Plausible / Umami / GA4) & cookie notice scope | Optional at launch. |
| **NB-10** | Initial `/resources` starter articles (2–4 guides vs launch-ready placeholder state) | Confirm in Phase 3/4. |
| **NB-11** | Response SLA for enquiries (e.g., within 24–48 business hours) | Confirm before publishing `/contact` reassurance copy. |
| **NB-12** | Real student testimonials / outcomes (only *after* founding batch completes!) | Strictly omitted at launch — zero fabrication. |

---

## Deliverable 13 — 7-Phase Development Roadmap (`Proposed`)

Aligned with the existing 7-phase gate model recorded in `PROJECT_STATUS.md`:

| Phase | Phase Title | Key Deliverables & Exit Gate | Status |
|---|---|---|---|
| **Phase 1** | **Discovery & Business Requirements** | Business/brand brief, 6-competitor audit, audience analysis, sitemap, page specs, CCNA v1.1/v2.0 mapping, user journeys, FRD, tech/DB architecture, SEO, security/privacy, missing info list, roadmap, risk register, draft legal outlines. | **Completed — Awaiting Approval** |
| **Phase 2** | **UX Architecture, Design System & Visual Previews** | Typography pairing, exact color tokens & contrast audit, wireframes/visual previews of Homepage, mobile navigation, footer, course page & enquiry form (**preview before full build** per D-002!). | Pending Phase 1 approval |
| **Phase 3** | **Project Setup & Core Frontend Foundation** | Initialize Next.js + React + TypeScript + Tailwind CSS repo, brand tokens/assets, reusable layout/nav/footer, typed config & data layer (`site.ts`, `pricing.ts`, `courses/ccna.ts`, `batches.ts`). | Not started |
| **Phase 4** | **Public Pages & Content Implementation** | Build all 11 pages (Homepage, CCNA, Learning Experience, Career Support, About, Upcoming Batches, Resources, Contact UI, 3 legal pages with approved/draft text), responsive checks. | Not started |
| **Phase 5** | **Firebase Firestore & Enquiry Backend** | Configure Firebase project (`asia-south1`), strict Firestore rules, Admin SDK route handler `/api/enquiries`, `zod` validation, honeypot/rate limiting, international phone handling, end-to-end persistence testing & Console view setup. | Not started |
| **Phase 6** | **QA, SEO, Security, Accessibility & Staging Review** | Full desktop/tablet/mobile QA (no overlaps/clipping/console errors), Lighthouse audits, WCAG contrast/keyboard checks, JSON-LD/sitemap/robots/OG verification, security header verification, Netlify branch staging review. | Not started |
| **Phase 7** | **Production Launch & Handover** | Legal sign-off check, `pinglabs.com` DNS + HTTPS cutover on Netlify, production smoke test (real test enquiry + delete), founder handover guide (how to check enquiries, edit price/dates/modules, run backups, add future courses). | Not started |

---

## Deliverable 14 — Risk & Assumption Register

### 14.1 Risk Register
| ID | Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|---|
| **R-01** | **CCNA v1.1 → v2.0 Transition (Feb 3, 2027)** — Publishing a purely v1.1 syllabus 6 weeks before retirement could quickly look outdated next to PyNet Labs & AimNxt. | High | High | Modularize M1–M9 with `v1.1` / `v2.0` / `both` tags; confirm target blueprint version with founder before Phase 2/4 content lock. |
| **R-02** | **Netlify Free Credit Exhaustion (300 credits/mo hard stop)** — Frequent pushes to `main` (15 credits each) pause the live commercial website. | High | Medium | Use free branch/preview deploys for testing, batch prod deploys, or move to Netlify Personal (~$9/mo) once live. |
| **R-03** | **Legal Non-Compliance (Non-refundable wording / missing DPDP notices / missing legal entity)** — Exposure under Indian Consumer Protection Act 2019, E-Commerce Rules 2020, and DPDP Rules 2025. | High | Medium | Keep legal pages clearly watermarked as drafts; require qualified legal review + real entity/grievance details before public launch. |
| **R-04** | **No Payment Gateway Selected** — Manual enrolment adds friction and slows conversions if scaling. | Medium | Medium | Communicate clear, honest manual enquiry → confirmation step; design pricing/config cleanly for future payment integration without hardcoding fake links. |
| **R-05** | **Firestore Spark Free Tier Limits & No Automated Backups** — Daily quota cap pauses writes; accidental deletion has no PITR. | Medium | Low | Server-side rate limiting prevents bot write exhaustion; add periodic manual exports; document Blaze upgrade trigger. |
| **R-06** | **Solo-Founder Bandwidth** — One person teaches, handles enquiries, runs ops, and oversees website updates. | Medium | High | Keep initial stack zero-maintenance (no LMS, no public admin UI, no live chat); use Firebase Console + simple Git config edits; defer extras. |
| **R-07** | **Brand Contrast Issues (Red/Orange on White)** — `#FF7A00` / `#FF0000` small text fails WCAG AA readability. | Low–Med | Medium | Restrict brand red/orange to accents, icons, borders, large headings, and tested button pairs; use `#111111` / `#4A4A4F` for body copy. |
| **R-08** | **Zero Existing Testimonials / Proof at Launch** — Competitors display hundreds of reviews; new brand starts from zero. | Medium | High | Compensate honestly with clarity, curriculum rigor, transparent `₹3,999` fee, real founder credentials, and clean technical polish — never fabricate reviews. |
| **R-09** | **International Enquiry Drop-Off Without Time Zone** — Overseas learners may hesitate if no batch time zone is listed. | Medium | Medium | Explicitly allow timezone questions in `/contact` message field and add confirmed timezone badges as soon as founder locks schedule. |

### 14.2 Explicit Assumptions (`Pending confirmation` where applicable)
- **A-01:** Website copy will be published in **English** initially (for both India and international learners).
- **A-02:** `₹3,999` is assumed to be the founding-batch price in **INR** (tax/GST exclusivity/inclusivity is pending founder confirmation).
- **A-03:** Course recordings will be hosted in **Google Drive** under founder-controlled access restricted to enrolled learners' Google/email accounts.
- **A-04:** Enquiries will be handled manually by the founder (email/phone) with **no automated email drip** required at launch.
- **A-05:** `pinglabs.com` domain is owned (or will be registered) by the founder prior to Phase 7 DNS cutover.
- **A-06:** Competitor sites may change over time; the audit reflects live state observed on **December 21, 2026**.

---

## Sign-Off Checklist (Phase 1 Approval Gate)

Before Phase 2 begins, please review and confirm:
1. Overall Phase 1 Blueprint, Sitemap (11 pages), and Positioning direction.
2. Whether the founding batch will target **CCNA 200-301 v1.1**, **v2.0 (Feb 3, 2027+)**, or **both (bridged)**.
3. Confirmation of the proposed **technical architecture** (Next.js + TypeScript + Tailwind + Firebase Firestore + Netlify Free/Personal).
4. Any available **Blocking Information** items from Deliverable 12 (founder bio/email/logo transparent export/legal entity/hosting preference).
