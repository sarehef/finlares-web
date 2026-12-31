# Project Brief — FinLARES

> Master product, UX, and engineering decision record synced with [project.config.yaml](../project.config.yaml).
> This brief is written in English to align with the engineering blueprint, while all end-user website copy is strictly **Persian (`fa`, RTL)**.

---

## 1. Purpose & Product Identity

- **What FinLARES is (Pure-AI Startup Identity):**
  FinLARES (`فین‌لارس`) is a **Pure-AI** financial intelligence startup built around a **single shared AI Financial Intelligence Engine** (`موتور هوشمند مالی مشترک`). Rather than being a simple charting tool, a traditional signal channel, or a black-box return predictor, FinLARES turns fragmented market data, quantitative indicators, news sentiment, and individual investor constraints into **evidence-grounded, audited, and personalized financial decisions**.
- **One Shared AI Core, Multiple Products & Delivery Surfaces:**
  Every product on the platform is powered by the same core AI engine; products differ in **who they serve**, **how the user interacts with them**, and **how value is packaged**—not in the underlying intelligence:
  - **Core AI Capabilities (Engineering Reality):**
    1. *Structured Evidence Pipeline:* Aggregates market data, technical/risk indicators, trend forecasts, and market-news sentiment alongside investor risk constraints.
    2. *Step-Level Reasoning Verification & Refinement (`JEV Verifier`):* Audits each reasoning step for consistency with market evidence, logical flow, and risk constraints, locally correcting inconsistent steps before output.
    3. *Multi-Agent Deliberation (`LLM-as-a-Judge`):* Specialized AI agents (technical/strategy traders, on-chain, macro/economic calendar) deliberate to evaluate market conditions and entry/exit parameters.
    4. *Immutable, Timestamped Signal Ledger:* Records every signal (`فعال`, `موفق`, `ناموفق`, `اصلاح‌شده`, `لغوشده`) permanently with zero cherry-picking.
    5. *Personalized Fit Score (`امتیاز تناسب`):* Separates a signal's historical performance from how well it fits a specific user's risk tolerance, horizon, and portfolio exposure.
  - **User-Facing Product Surfaces:**
    1. **Personal Investment Intelligence (Tiered Subscriptions):** Risk assessment, personalized portfolio allocation, market insights, Telegram alerts, and dedicated consultation tiers via Web App and Telegram Bot.
    2. **Signal Marketplace & Virtual Analysts (`بازارکده سیگنال`):** Transparent directory offering individual signal purchases with immutable histories, personalized FinLARES scores, and pinned signal cards when inspecting an analyst's profile.
    3. **Dual-Role Workspace (`/profile`):** Dedicated **Investor (`کاربر`)** and **Analyst (`تحلیلگر`)** portals with distinct role-scoped color themes (Emerald vs. Indigo), live portfolio preview, monetization qualification tracker, and signal publishing studio.
    4. **Market Feed & Analytical Content (`فید و مقالات تحلیلی`):** Curated market news, sentiment digests, and educational insights across Bourse, Online Gold, Crypto, and Macro.
    5. **Enterprise Financial Intelligence (`راهکارهای سازمانی`):** Focused strictly on two enterprise products—**Token-Based Financial Intelligence API** and **Enterprise Copy-Trading Plugin** (e.g., for platforms such as Korsi / «کرسی»).
    6. **Smart Copy Trading (`کپی‌تریدر`):** Risk-controlled strategy following (consumer preview and enterprise plugin offering).
    7. **Product Lab (`/catalog` — «آزمایشگاه محصول»):** Header-accessible interactive demo hub enabling accelerator judges, technical evaluators, and prospective partners to test live prototypes and modules in one place.
- **Website type:** Hybrid (`business-website` + interactive dual-role `web-application` dashboard + judge/evaluator demo hub).
- **Primary goal for users:**
  - *Retail investors:* Browse live market prices, inspect transparent analyst track records without losing their selected signal card, assess their risk profile, preview personalized portfolios, buy individual signals or tiered subscriptions, and manage their workspace in a clear investor-focused portal.
  - *Independent analysts:* Track marketplace monetization qualification gates, publish priced active signals with horizons and R/R calculation, manage immutable signal histories, and prepare for Copy-Trading integration.
  - *Institutional / B2B buyers:* Evaluate the Token-Based Financial Intelligence API and Enterprise Copy-Trading Plugin, and request a demo or pricing inquiry.
  - *Accelerator judges & evaluators:* Quickly navigate and test all working prototypes, interactive flows, and Agentic AI concepts from the header Product Lab («آزمایشگاه محصول»).
- **Success looks like:**
  - A cohesive, accessible, responsive Persian RTL web application deployed on GitHub Pages that speaks in clear, trustworthy **product and user-value language** (never raw business-plan prose), with complete mock interactive flows across all 16 routes.

---

## 2. Users, Audiences & UX Copywriting Guidelines

### 2.1 Target Audiences

| Audience | Context & Devices | Primary Needs on the Website |
| --- | --- | --- |
| **Retail Investors & Active Traders** | Iran retail markets (Tehran Bourse, online gold, crypto); **mobile-first** | Clear, jargon-free explanation of how AI helps them decide; transparent analyst histories with pinned signal-card context; quick risk profiling; tailored portfolio preview; scannable subscription tiers and single-signal options. |
| **Independent Analysts** | Signal creators & market analysts; mobile + desktop | Transparent qualification gate tracking, immutable track-record building, signal publishing with pricing & time horizon, and earnings overview. |
| **Institutional & B2B Financial Firms** | Brokerages, crypto exchanges, investment funds, asset managers, trading platforms (e.g., Korsi / «کرسی»); **desktop-friendly** | Token-based AI API specs, enterprise Copy-Trading plugin integration, SLA clarity, and a direct demo/inquiry path. |
| **Accelerator Judges & Evaluators** | Startup studio / accelerator reviewers & technical evaluators; desktop + mobile | Fast, structured access via the header **«آزمایشگاه محصول»** (`/catalog`) to inspect working flows, verify Agentic AI depth, and test prototypes end-to-end. |

### 2.2 Localization, Direction & Accessibility

- **Languages / locales:** `fa` (strictly Persian for Release 1 end-user UI).
- **Text direction:** RTL (`rtl`) — combined `postcss-rtlcss` with `safeBothPrefix: true`.
- **Number & bidirectional formatting:** Use Persian digits (`۰–۹` via `Intl.NumberFormat('fa-IR')`) in Persian UI text; wrap Latin/LTR tokens (tickers, API names, URLs, emails, brand wordmark `FinLARES`) in `<span lang="en" dir="ltr">` or `<bdi lang="en" dir="ltr">`.
- **Accessibility target:** WCAG 2.2 AA (keyboard navigation, semantic landmarks, contrast compliance on dark surfaces, screen-reader labels including visually hidden check/cross status labels).

### 2.3 Brand Voice, UX Identity & Copywriting Rules (Critical)

> **Core Rule:** The business plan (`docs/Finance BP.pdf`) and research proposal (`docs/proposal.pdf`) are **internal strategy and R&D references**, NOT website copy. Every screen must translate business-model and AI-research concepts into **clear, trustworthy, benefit-driven Persian copy** tailored to the visitor.

- **Official Persian Spelling Standards:**
  - Always spell the brand as **«فین‌لارس»** (with half-space `ZWNJ`) — never `فین لارس` or `فینلرس`.
  - Always spell Korsi as **«کرسی»** — never `کورسی`.
  - Always spell Copy Trader as **«کپی‌تریدر»** (with half-space `ZWNJ`).
- **Placeholder / Mock Identity Policy:**
  - Never display fabricated Persian person names in end-user views. Mask mock analyst/author names across Signal Marketplace, followed analysts, and mock feed authors as **`**`**.
  - Display **only the three real founders** (`بهنام تاکی`, `محمد خاکی`, `ساره افتخاری`) on `/about` (no placeholder team cards).
  - Do not display fake phone numbers or generic placeholder office addresses in the footer; show official emails (`support@finlares.ir`, `b2b@finlares.ir`) and `تهران، ایران`.
- **Clean Typography & Zero English Eyebrow Clutter:**
  - Avoid decorative uppercase English eyebrow spans (`EXPLORE PLATFORM`, `MARKETPLACE & ENTERPRISE`, `PLAN COMPARISON`, `FINLARES / PRICING`, `Founding Team`) on Persian pages.
- **Technical Terms (`JEV Verifier`, `Multi-Agent`, `LLM-as-a-Judge`, `Fit Score`):**
  - Remove internal technical/research names from regular user-facing pages; highlight the `Agentic AI` identity subtly only in secondary elements (subtitles/badges), never in primary headlines.
  - Technical terms (`Agentic AI`, `JEV Verifier`, `Multi-Agent`, `MVP/Prototype/PoC`) are permitted inside **«آزمایشگاه محصول» (`/catalog`)** for accelerator judges and technical evaluators.
- **Never expose internal BP/R&D artifacts in customer-facing headlines:**
  - Never display internal typos or investor shorthand (`C2B`, `B2C Subscription-Based Investment Intelligence`, `GMV`, `ARPU`, `SAM/SOM`).
  - Never expose internal roadmap phase labels (`مرحله ۳ آزمایشی و ۴ تجاری`) or internal cost-markup formulas (`۱.۳× هزینه مستقیم پردازش مدل`) as customer pricing copy.

#### Business-Plan-to-UX Translation Matrix

| Internal BP / R&D Term (Avoid in User UI) | User-Facing Persian UX Framing (Use Instead) |
| --- | --- |
| `C2B` / `B2C Subscription-Based Investment Intelligence` | «اشتراک هوش سرمایه‌گذاری» / «سبد هوشمند و ریسک‌سنجی» |
| `چهار کانال تجاری` / `مدل‌های درآمدی` / `سایر کانال‌های تجاری` | «تعرفه‌ها و پلن‌های دسترسی» / «خرید تکی سیگنال و سرویس‌های سازمانی» |
| `۱.۳× هزینه مستقیم پردازش مدل` | «API هوش مالی بر پایه توکن — درخواست دمو و استعلام» |
| `کارمزد ۱۵٪ از هر تراکنش` (as buyer-facing headline) | «خرید تکی سیگنال — پرداخت به‌ازای هر سیگنال» |
| `مرحله ۱ (MVP)` / `مرحله ۳ و ۴` | Clean product CTAs without cluttered status tags |
| `Step-Level Reasoning Intervention · JEV Verifier` (on user pages) | «راستی‌آزمایی گام‌به‌گام استدلال» / «راستی‌آزمایی خودکار» |
| `Multi-Agent Deliberation · LLM-as-a-Judge` (on user pages) | «هم‌اندیشی چنددیدگاهی و جمع‌بندی نهایی» (subtle `Agentic AI` secondary tag) |
| `کاتالوگ MVP and Prototype` | **«آزمایشگاه محصول»** in the primary header (judge & evaluator demo hub) |

### 2.4 Pricing & Commercial UX Framing (`/pricing`)

All commercial offerings are presented cleanly in buyer-oriented Persian without a separate comparison table or redundant "Active Services" band:

1. **Tiered Individual Subscriptions with Integrated Check/Cross Comparison & Inline Duration Buttons:**
   - **3 unified tier cards:** **«پایه»** (690,000 Toman/mo), **«حرفه‌ای»** *(پیشنهاد ویژه)* (1,290,000 Toman/mo), and **«پلاتینیوم»** *(مشاوره اختصاصی)* (2,490,000 Toman/mo), badged as preview/experimental pricing.
   - Each card displays the same **7-item single-column RTL checklist** using teal check icons (`✓`) for included features and muted cross icons (`✕`) for excluded features so tier differences are immediately scannable (Basic: 2/7, Pro: 4/7, Platinum: 7/7 including periodic portfolio reviews, dedicated consultations, and priority support).
   - Each card contains **3 direct purchase buttons** inside the card—**ماهانه**, **سه‌ماهه (۱۰٪ تخفیف)**, and **شش‌ماهه (۱۵٪ تخفیف)**—displaying the exact computed price and toggling that tier+duration directly in the shopping cart (`CartStore`).
2. **Single-Signal Purchases & Enterprise Offerings (3 uncluttered cards without status tag clutter):**
   - **خرید تکی سیگنال:** Pay-per-signal access in Signal Marketplace → CTA «ورود به بازارکده سیگنال» (`/analysts`).
   - **API هوش مالی بر پایه توکن:** Usage/token-based institutional API with SLA → CTA «درخواست دمو و استعلام» (`/b2b`).
   - **پلاگین کپی‌تریدینگ سازمانی:** Plug-and-play organizational Copy Trading & automated risk management (e.g., for platforms such as «کرسی») → CTA «درخواست دمو و همکاری» (`/b2b`).

---

## 3. Scope & Complete Route Map

Header navigation (`AppShell`): `فین‌لارس` (`/`) | `محصولات ▾` (`بازارکده سیگنال`, `سبد هوشمند و ریسک‌سنجی`, `کپی‌تریدر`, `راهکارهای سازمانی`) | `نیوز فید و بلاگ` (`/feed`) | `آزمایشگاه محصول` (`/catalog`) | `تعرفه‌ها` (`/pricing`) | `درباره ما` (`/about`) | `تماس با ما` (`/contact`) | `سایر ▾` (`قوانین و مقررات`, `پشتیبانی`).

All 16 routes present in [src/app/app.routes.ts](../src/app/app.routes.ts):

| Feature ID | Route | User-Facing Role & Description | Priority | Release 1 Status |
| --- | --- | --- | --- | --- |
| `home` | `/` | Minimal visual landing page featuring the full-bleed 50/50 Hero (`Fin \| LARES`) and the Live Market Prices ticker band; detailed product copy lives on inner pages. | `must` | Active (mock ticker) |
| `analysts` | `/analysts` & `/analysts/:id` | Signal Marketplace & analyst detail profiles showing complete immutable signal histories (`موفق`, `ناموفق`, `اصلاح‌شده`, `لغوشده`), masked placeholder names (`**`), FinLARES score filters, single-signal cart selection, and **pinned signal-card continuity**: clicking an analyst name passes `?signal=<id>` and pins that exact `<app-signal-card>` at the top of `/analysts/:id` with direct cart toggle. | `must` | Active (mock data) |
| `risk-assessment` | `/risk-assessment` | Interactive 5-question risk-profiling questionnaire mapping the user to Low, Medium, or High risk profiles, persisted client-side for portfolio and profile previews. | `must` | Active (client-side state) |
| `portfolio` | `/portfolio` | Personal portfolio dashboard displaying risk-tailored asset allocation (stacked bar, table, weights) and automatic constraint verification linked to the user's saved risk profile. | `must` | Active (mock data) |
| `pricing` | `/pricing` | Unified 3-tier subscription comparison cards (single-column `✓`/`✕` checklist + 3 inline 1/3/6-month cart buttons) and 3 clean cards for single-signal purchases, token-based B2B API, and enterprise Copy-Trading plugin. | `must` | Active (mock cart integration) |
| `b2b` | `/b2b` | Enterprise solutions page focused strictly on **two B2B products**—Token-Based Financial Intelligence API and Enterprise Copy-Trading Plugin (e.g., «کرسی»)—plus target-organization highlights and a validated demo/inquiry form. | `must` | Active (mock form) |
| `copy-trader` | `/copy-trader` | Smart Copy Trading showcase explaining risk-controlled strategy following for retail early-access and linking organizations directly to the Enterprise Copy-Trading Plugin on `/b2b`. | `should` | Preview / Upcoming |
| `catalog` | `/catalog` | **«آزمایشگاه محصول»** — Header-accessible interactive demo hub for accelerator judges and technical evaluators showcasing Agentic AI, `JEV Verifier`, `MVP`, `Prototype`, and `PoC` modules with expandable results and live demo links. | `should` | Active (judge & demo hub) |
| `feed` | `/feed` | Market news feed and analytical articles with category/type/read-time filters, search, bookmarks, masked mock authors (`**`), and article detail views. | `should` | Active (mock data) |
| `profile` | `/profile` | Guarded **dual-role workspace** with distinct role themes (**Emerald `#4CC38A`** for Investor vs. **Indigo `#8B7CF6`** for Analyst) applied across sidebar, hero, cards, shadows, hovers, active buttons, and focus states, plus automatic redirect to `/profile` when switching roles from a role-specific sub-route. **Investor mode:** active subscription tier, risk profile, inline AI portfolio allocation preview, Telegram status, investor-only shortcuts, signals/cart, watchlist, and tiered subscription upgrades. **Analyst mode:** 3-gate marketplace monetization qualification tracker (`≥20` resolved signals, `≥60%` win rate, `≤15%` max drawdown), Signal Studio with single-signal pricing + time horizon publishing `'active'` (`فعال`) signals, immutable signal history (`فعال`/`موفق`/`ناموفق`/`اصلاح‌شده`/`لغوشده`), Copy-Trading readiness link, performance breakdown, and earnings. | `should` | Active (mock auth & state) |
| `auth` | `/auth` | Mock sign-in / registration flow enabling visitors and evaluators to enter the guarded `/profile` workspace. | `should` | Active (client-side mock) |
| `cart` | `/cart` | Client-side shopping cart for previewing tiered subscription plans and single-signal selections (no live payment gateway in Release 1). | `should` | Active (client-side mock) |
| `about` | `/about` | Brand mission, transparency principles, audited signal ledger preview, plain-Persian 3-stage Agentic AI engine overview (no internal research names), and **only the 3 real IUST founders**. | `should` | Active |
| `contact` | `/contact` | Public inquiry form and official communication channels (`support@finlares.ir`, `b2b@finlares.ir`). | `should` | Active (mock form) |
| `terms` | `/terms` | Platform terms of use, regulatory disclosures, AI-generated content policy, and non-advisory disclaimers. | `could` | Active |
| `support` | `/support` | User help center, FAQs, and support/B2B contact pathways. | `could` | Active |

**Out of scope for Release 1:**
- Live backend services, real authentication/session infrastructure, and persistent server-side databases.
- Real payment processing / Zarinpal or bank gateway integration.
- Live trade execution or automated brokerage order routing.
- Public promotion or encouragement of direct cryptocurrency buying/selling.
- `@ng-bootstrap/ng-bootstrap` and third-party charting libraries (deferred; use native HTML + Bootstrap CSS + design tokens).

---

## 4. Integrations

| System / Service | Purpose | Kind | Docs Available? |
| --- | --- | --- | --- |
| Typed In-Memory Mock Adapters | Release 1 data layer with strict DTO/Model boundaries ready to swap for live REST APIs | `api` (mock) | Internal (`src/app/features/*/services/`) |
| Runtime Config (`public/config.json`) | Environment-agnostic base URL and feature flags for GitHub Pages and future staging/prod | `other` | Internal (`src/app/core/config/`) |
| Telegram Bot *(planned external channel)* | Companion channel for risk profiling, analyses, and signal delivery | `messaging` | Planned (URL TBD) |
| Enterprise Workflow Plugins *(roadmap, e.g., Korsi / «کرسی»)* | Organizational Copy Trading and AI intelligence inside partner platforms | `api` / plugin | Planned (B2B phase) |

---

## 5. Technology Preferences

- **Framework:** Angular 22 (standalone components, zoneless change detection, `OnPush`, signals for state, lazy-loaded feature routes with `withComponentInputBinding()`, strict TypeScript, `2025` file-name style, `app` selector prefix).
- **CSS & Styling:** SCSS + Bootstrap `~5.3.9` + `postcss-rtlcss` (combined mode, `safeBothPrefix: true`). Strictly design-token driven (`@use "abstracts" as ds`, `ds.*` functions, `var(--ds-*)`, and project tokens in `src/styles/config/_project.scss` + `src/styles/project/_surfaces.scss`).
- **Fonts:** `@fontsource-variable/vazirmatn` (self-hosted), stack: `"Vazirmatn Variable", "Vazirmatn", Tahoma, system-ui, sans-serif`; Latin fallback: `"Times New Roman", "Segoe UI", Arial, Helvetica, sans-serif`.
- **Rendering:** Client-side rendering (`csr`, `--ssr=false`).
- **Testing:** Vitest (`ng test --watch=false`).
- **Hosting / Deployment:** GitHub Pages (`https://<username>.github.io/<repo>/`) using `--base-href` and runtime `public/config.json`.
- **Approved extra runtime dependencies:** `bootstrap@~5.3.9`, `@fontsource-variable/vazirmatn`.
- **Deferred / forbidden for Release 1:** `@ng-bootstrap/ng-bootstrap`, third-party charting libraries.

---

## 6. Design Preferences

Synced with [project.config.yaml](../project.config.yaml), [src/styles/config/_project.scss](../src/styles/config/_project.scss), and recorded deviations (`DEV-001`, `DEV-002`):

- **Visual direction:** Measured, ledger-exact institutional dark fintech.
- **Color palette:**
  - Primary: `#E6F1F5`
  - Secondary: `#B47A83` (Dusty Burgundy)
  - Neutral: `#111720` (Deep Ink-Slate)
  - Accent: `#38A3A5` (Mineral Teal)
  - Gold highlight: `#B49A5A` (Antique Gold)
  - **Dual-Portal Role Accents (`/profile` via `[data-portal-role]`):**
    - Investor (`portal-user`): `#4CC38A` (Soft Emerald)
    - Analyst (`portal-analyst`): `#8B7CF6` (Deep Indigo / Violet)
    - Role accents govern sidebar borders/active items/switcher, hero top bar & glow, card borders/tints/box-shadows/hover elevations, icon tiles, badges, focus rings, and primary buttons across all `/profile` child pages.
- **Typography:** Self-hosted `Vazirmatn Variable` for Persian; Latin fallback for English technical/brand tokens.
- **Corner style:** `default` (`$radius-scale-factor: 1`).
- **Density:** `comfortable`.
- **Themes:** Dark-only global theme (`default: dark`, `enabled: [dark]`, `user_selectable: false`, `follow_system: false`), with runtime role-accent theming inside `/profile`.
- **Layout shell:** Fixed top horizontal navbar on desktop (transparent at top, frosted dark on scroll) with off-canvas mobile drawer below `lg`, plus token-driven `.fl-glass-card` and `.fl-brutalist-card` surfaces (`DEV-002`).
- **Brand assets:** Typographic wordmark `FinLARES` with minimal placeholder mark (final SVG logo assets pending).

---

## 7. Constraints

- **UX & Copywriting Guardrail:** All user-facing screens must use clear, user-centered Persian copy as defined in Section 2.3 (consistent `فین‌لارس` & `کرسی` spelling, masked `**` placeholder names, no decorative English eyebrow spans, and no leaked business-plan jargon or internal research names outside `/catalog`).
- **Regulatory & Consumer-Protection Guardrails (from `Finance BP.pdf` §3.2):**
  - FinLARES does not currently hold financial advisory or portfolio-management licenses; paid public launch of personalized recommendations and paid signal sales is gated on formal legal counsel review.
  - Non-advisory, AI-generated, and consumer-protection disclosures are consolidated on `/terms` (plus contextual preview banners on `/copy-trader`, `/catalog`, and `/profile/analyst-studio`) without adding intrusive top banners on `/analysts`, `/risk-assessment`, or `/portfolio`.
  - Maintain **complete, immutable, timestamped signal histories** (`فعال`, `موفق`, `ناموفق`, `اصلاح‌شده`, `لغوشده`) with zero cherry-picking.
  - **Do not promote or encourage direct cryptocurrency buy/sell** on public pages.
- **Performance budgets:** Initial bundle `700 kB` warn / `1000 kB` error; component styles `4 kB` warn / `8 kB` error.
- **Browser support:** `defaults`.
- **Blueprint compliance:** Never modify files inside `./docs/web-design-blueprint-system/`; record any intentional deviations in `project.config.yaml` → `customizations.deviations`.

---

## 8. Open Questions

- **Production deployment & external links:** Final GitHub repository slug / custom domain for production `--base-href`, official Telegram bot URL, and social links.
- **Brand assets:** Final SVG logo and favicon pack when available.
- **Legal review:** Written legal opinion regarding AI-generated signals, Fit Score classification, and institutional API/plugin boundaries prior to enabling paid public transactions.
