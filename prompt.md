# Cursor prompt: RESOP proposal as a web slide deck

Paste everything below the line into Cursor (Agent mode, empty folder).

---

You are a senior front-end engineer. Build a **web-based slide deck** (PowerPoint-style presenter) that recreates the 14-slide commercial proposal "Real Estate Sales Operation Platform (RESOP)" by Sheva Technologies. It will be presented full-screen in meetings and also shared as a link, so it must feel like a polished presentation, not a scrolling website.

## Stack (use exactly this)
- **Vite + React 18 + TypeScript**, Tailwind CSS v3, **Framer Motion** (transitions), **Recharts** (chart), **react-icons** (use the `fa` set, i.e. FontAwesome 5, names given per slide).
- Font: **Space Grotesk** (Google Fonts, weights 400/500/600/700). Headings 700, labels uppercase with letter-spacing.
- No backend. Deployable as static files to Vercel/Netlify.

## Core deck behaviour
1. **Fixed 16:9 stage (1920x1080 design size)** that scales to fit any viewport with CSS `transform: scale()` computed from `window` size (letterboxed on a dark background). All slide layouts are authored at 1920x1080 so they look identical everywhere. Recompute on resize.
2. **Navigation**: Right/Down/Space/PageDown = next, Left/Up/PageUp = previous, Home/End = first/last, number keys + Enter = jump to slide, `F` = fullscreen toggle, `G` = grid overview, `Esc` = exit overview/fullscreen. Also on-screen prev/next buttons, swipe on touch, and click zones on the left/right edges. Auto-hide controls after 2.5s of no mouse movement.
3. **Transitions**: direction-aware slide transition (forward = slide/fade from right, back = from left) using Framer Motion `AnimatePresence`, ~350ms, ease-out. Inside each slide, stagger-reveal cards/rows (60-90ms stagger, fade + 16px rise). Respect `prefers-reduced-motion`.
4. **Progress**: thin gold progress bar at the bottom, slide counter "03 / 14", and a persistent footer on slides 2-14: `SHEVA TECHNOLOGIES · info@shevadigitals.com · +251 98 551 9439 · shevadigitals.com` (left, small, muted) and the slide number (right).
5. **Overview grid** (`G`): thumbnails of all slides (render the real slides scaled down), click to jump.
6. **URL sync**: hash routing `#/5` so each slide is linkable and refresh keeps position.
7. **Presenter extras**: `P` toggles a simple presenter mode (current slide + next-slide preview + elapsed timer) in a second view; optional speaker notes field per slide in the data file (can be empty).
8. **Print/PDF**: `@media print` stylesheet that outputs one slide per page at 16:9 so Ctrl+P gives a clean PDF.
9. Accessible: semantic headings, focus-visible states, aria-labels on buttons, sufficient contrast.

## Architecture
```
src/
  main.tsx, App.tsx
  components/
    Deck.tsx            // stage scaling, navigation, transitions, hotkeys, hash sync
    SlideFrame.tsx      // footer, slide number, padding
    Overview.tsx        // grid mode
    PresenterView.tsx
    ui/ StatCard, IconCircle, PricingCard, Badge, Strip, StepRow, StageCard, DataTable
  slides/
    01Title.tsx ... 14NextSteps.tsx   // one file per slide
  data/proposal.ts      // ALL copy, prices, table rows, chart data (single source of truth)
  styles/tokens.css     // CSS variables
```
Keep all text and numbers in `data/proposal.ts` so content can be edited without touching layout. Slide components are pure and render from that data.

## Design tokens (match the original deck)
- Navy `#17304D` (dark slides, primary text, dark cards)
- Gold `#D4A02C` (accent, badges, highlights, step circles)
- Slate `#5B7083` (secondary text)
- Light panel `#EEF2F7` (card backgrounds), Border `#DDE3EA`, Muted `#8FA3B8`
- Green `#1F8A70` (check marks), White `#FFFFFF`
- Look: flat, clean, generous whitespace, 12-16px radius cards with 1px `#DDE3EA` border and a very soft shadow. Title slide and slide 14 use a full navy background; all others are white with navy titles (approx. 56px, weight 700, top-left, 96px side padding).
- Gold small-caps eyebrow labels (letter-spacing 0.2em), navy bold values.

## Slides (content must be verbatim)

**1. Title (navy bg)**
Top-left wordmark "SHEVA TECHNOLOGIES" (letter-spaced). Gold eyebrow: "COMMERCIAL PROPOSAL · PACKAGES AND PRICING". Large white title: "Real Estate Sales Operation Platform (RESOP)". Subtitle: "One platform to follow up leads, control stock and pay commissions, for sales teams of 50 to 1,000+ agents." White details panel at the bottom with 4 columns (gold label + navy bold value): DOCUMENT: Proposal and pricing · DEVELOPED BY: Sheva Technologies · AUTHOR: Yerosen Diriba · DATE: December 7, 2026.

**2. "One platform for the whole sales team"**
Three stat cards in a row: first navy with gold number, other two light: `200+` SALES AGENTS · `6` GUIDING PRINCIPLES · `4` ROLLOUT STAGES. Count-up animation on the numbers. Below, three columns each with a gold circle icon, bold title, description:
- FaUserCheck: "One lead, one owner" / "Every lead is recorded once, with its source, and followed up by one accountable agent."
- FaLock: "Stock is never sold twice" / "A unit held or booked by one agent is instantly unavailable to everyone else."
- FaCheckDouble: "Price and pay need approval" / "Every change is recorded with who asked, who approved and why."

**3. "What the platform covers"** (2x3 grid of cards, gold icon circle, bold title, one-line description)
- FaUsers: Leads and follow-up / One owner per lead, with reminders and scoring
- FaBuilding: Units and booking / Live stock, instant holds, no double-selling
- FaTags: Price control / Price changes only through approval
- FaCoins: Commissions and claims / Clear schemes, statements and a visible trail
- FaBullhorn: Materials and messaging / One library, plus WhatsApp and Telegram
- FaChartLine: Management dashboards / Live views for every role, agent to top

**4. "What you get with Sheva"** (5 benefit cards + availability card)
- FaFileAlt: Comprehensive reports / Sales, stock, commission and source reports
- FaSyncAlt: Real-time data updates / Dashboards kept within minutes of real time
- FaCreditCard: Flexible payment / One-time or subscription, paid in stages
- FaDatabase: Full data ownership / Your records, exportable at any time
- FaUserFriends: Client portal / Buyers see bookings, payments and documents
Availability card "Available on": Web (FaGlobe), Android app (FaAndroid), iOS app (FaApple). Footnote: "Client portal is part of Enterprise and an add-on for Professional."

**5. "Two ways to own and run it"** (two large cards side by side; the second card navy)
- MODALITY 1 / One-time payment / "Full handover, full management" / bullets: You own the platform and run it in-house; Source code, deployment and training handed over; Pay once, with optional annual support; Best for developers with their own IT team
- MODALITY 2 / Subscription / "Managed by Sheva" / bullets: Sheva hosts, updates, monitors and supports; Low setup fee and a predictable monthly cost; Add users and projects as you grow; Best for teams that want to focus on selling

**6. "Three packages, in both modalities"** (comparison matrix; header row navy with Essential / Professional / Enterprise; Professional column subtly highlighted; ✓ in green, "—" muted)
| Feature | Essential | Professional | Enterprise |
|---|---|---|---|
| Leads, follow-up, pipeline, holds and booking | ✓ | ✓ | ✓ |
| Supervisor dashboards and standard reports | ✓ | ✓ | ✓ |
| Commissions, statements and claims | ✓ | ✓ | ✓ |
| Price-change approval and quotations | ✓ | ✓ | ✓ |
| Material library, WhatsApp and Telegram | — | ✓ | ✓ |
| Management dashboards and report builder | — | Dashboards | Dashboards + builder |
| Customer documents and e-signature | — | — | ✓ |
| Client portal | — | Add-on | ✓ |
| Payment tracking and channel-partner access | — | — | ✓ |
| Targets and leaderboards | — | — | ✓ |
Animate rows in one by one.

**7. "What each package includes"** (3 cards + bottom strip)
- Essential / "Selling with control": Lead entry, source tracking · Assignment, duplicate control · Follow-ups and Today screen · Pipeline and site visits · Unit holds and booking · Dashboards, standard reports
- Professional / "Everything in Essential, plus": Commissions and claims · Price approval, quotations · Material library · WhatsApp and Telegram alerts · Management dashboards
- Enterprise / "Everything in Professional, plus": Documents, e-signature · Client portal · Payment tracking · Partner and broker access · Targets and report builder
Strip: "All packages: real-time data · comprehensive reports · full data ownership · web, Android, iOS"

**8. "One-time payment: full handover"** (3 pricing cards; Professional is navy, slightly raised, with a gold "MOST CHOSEN" badge)
- Essential / Selling with control / **ETB 378,000** one-time license / Leads, pipeline, follow-up · Unit holds and booking · Supervisor dashboards · Standard reports
- Professional / Money and governance / **ETB 798,000** one-time license / Everything in Essential · Commissions and claims · Price approval, quotations · WhatsApp and Telegram · Management dashboards
- Enterprise / Companywide / **ETB 1,365,000** one-time license / Everything in Professional · Client portal, e-signature · Payments, partner access · Targets and report builder
Strip: "Every package includes full source code handover, deployment, training and 12 months of warranty support."
Footnote: "ETB, including applicable taxes. Indicative until discovery is complete."
Animate prices with a count-up. Format numbers with thousands separators.

**9. "Subscription: managed by Sheva"** (same layout as slide 8)
- Essential / Selling with control / **ETB 33,750** per month / + ETB 20,500 one-time setup / Essential feature set · Hosting, backups, updates · Sheva-managed support
- Professional (MOST CHOSEN) / Money and governance / **ETB 45,600** per month / + ETB 20,500 one-time setup / Professional feature set · Hosting, backups, updates · Priority support
- Enterprise / Companywide / **ETB 67,200** per month / + ETB 20,500 one-time setup / Enterprise feature set · Hosting, backups, updates · Account manager
Strip: "Hosting, monitoring, upgrades and support are all managed by Sheva. Annual billing saves 10%."
Footnote: "ETB, excluding applicable taxes. Indicative until discovery is complete. Minimum term and notice period set in the agreement."

**10. "Flexible payment, full data ownership"** (two horizontal 3-step flows + bottom band)
- Row label "One-time payment": 1) Signing: "Agreement Signing" → 2) Go live: "Pilot testing and training" → 3) Start: "Go live and start operation". Caption: "Optional support and updates"
- Row label "Subscription": 1) Setup: "Signing" → 2) Monthly: "Or quarterly" → 3) "−20%": "Annual billing". Caption: "Cancel with 90 days' notice and take a full data export."
- Band with FaDatabase icon: "Full data ownership" / "Your leads, client records, documents, prices and commissions belong to you. They are kept separate from every other customer and can be exported at any time."

Note for the dev: the source deck had a typo ("trainig") and shows "-20%" for annual billing here while slide 9 says "saves 10%". Keep copy as written above, but leave a `// TODO(content)` comment in `data/proposal.ts` flagging the 20% vs 10% inconsistency so the author can resolve it.

**11. "Three-year cost at a glance"** (Recharts clustered column chart + two insight cards on the right)
Chart title: "Total cost over 3 years (ETB thousands)". Categories: Essential, Professional, Enterprise.
- Series "One-time (license + support from year 2)" navy: 514, 1085, 1856
- Series "Subscription (setup + 36 months)" gold: 620, 1315, 2587
Show data labels with thousands separators (e.g. "1,085"), legend at the bottom, light gridlines, animated bars on slide enter, tooltips.
Insight cards: (light) "One-time costs less" / "when you have the team to host and run the platform yourself." and (navy, gold title) "Subscription removes IT burden" / "Hosting, upgrades, monitoring and support stay with Sheva."
Footnote: "One-time totals exclude your own hosting and admin costs."

**12. "Rollout and what each package unlocks"** (5 stage cards in a row, first one navy; then 3 gold package bars)
- WEEKS 1–4 / Discovery / Map how you sell and agree the rules
- MONTHS 2–5 / 1 · Selling with control / Leads, pipeline, holds and booking
- MONTHS 6–8 / 2 · Money and governance / Commissions, claims and price approvals
- MONTHS 9–12 / 3 · Companywide / All teams, portal and e-signature
- FROM MONTH 13 / 4 · Improvement / Predictive scoring and forecasting
Package bars aligned under the stages they cover: Essential = Stage 1 · Professional = Stages 1–2 · Enterprise = Stages 1–3, then improvement.
Footnote: "Each stage starts with a 2–4 week pilot on one project. Timings are indicative and confirmed after discovery."

**13. "Other Projects"** (add-ons table, same table style as slide 6)
| Add-on | One-time modality | Subscription modality |
|---|---|---|
| Construction Management | Quoted | Quoted |
| Property Management | Quoted | Quoted |
| Additional project onboarding | Quoted | Quoted |
| Extra training on Digital Literacy | Quoted | Quoted |
| Annual support and updates | Quoted | Included |
| Custom integrations (accounting, ERP) | Quoted | Quoted |
Footnote: "WhatsApp Business and SMS message fees are billed at cost. ETB, excluding applicable taxes."

**14. "Next steps" (navy bg)**
Three numbered steps with gold circles: 1 Discovery workshop / "We map your sales process, commission and approval rules." · 2 Choose modality and package / "One-time or subscription, Essential, Professional or Enterprise." · 3 Sign and start the pilot / "Pilot on one project, then go or no-go before wider rollout."
White contact card on the right: italic bold "From Idea to Impact." / **Sheva Technologies** / "Digital Solutions & Technology | Addis Ababa, Ethiopia" / icons + `info@shevadigitals.com` (mailto link, FaEnvelope) · `+251 98 551 9439` (tel link, FaPhoneAlt) · `shevadigitals.com` (external link, FaGlobe). Footnote: "Pricing valid for 30 days from December 7, 2026."

## Quality bar
- Pixel-considered spacing: consistent 96px page margins, 24-32px gaps, one type scale (eyebrow 16, body 24, card title 32, slide title 56, hero 88).
- Nothing overflows at 1920x1080; test at 1366x768, 1920x1080, a 4K display and a phone in landscape.
- Slide 1 and 14 are the only navy full-bleed slides.
- Do not add content that is not listed above. Keep all copy exactly as written (except noting the TODO).
- Run `npm run build` and `tsc --noEmit` clean, then give me the run/deploy instructions (`npm i && npm run dev`, and Vercel deploy).

Build it in this order: (1) project setup + design tokens + Deck engine with 3 placeholder slides, (2) all 14 slides, (3) overview grid, presenter view, print CSS, (4) polish animations and responsive checks. Stop after step 1 to show me it working before continuing.