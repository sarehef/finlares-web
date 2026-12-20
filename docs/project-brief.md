# Project Brief — FinLARES

> Decision record synced with [project.config.yaml](../project.config.yaml).

## 1. Purpose

- **What the website/application does (1–3 sentences):** FinLARES is an AI-powered investment decision-support and portfolio management platform built around the FinLARES Financial Intelligence Engine (evidence-based decision support, not guaranteed returns or market prediction).
- **Website type:** Hybrid (`business-website` + experimental `web-application` dashboard)
- **Primary goal for users:** Help retail investors inspect transparent AI analyst histories, assess their risk profile, preview risk-tailored allocations, and help institutional clients explore B2B financial intelligence APIs and custom solutions.
- **Success looks like (measurable if possible):** Lean, accessible, responsive Persian RTL MVP deployed on GitHub Pages with complete mock interactive flows across all five routes.

## 2. Users

- **Target users and their context:** Retail investors in Iran (stock market, online gold, crypto — mobile-first responsive) and institutional/B2B financial firms (desktop-friendly).
- **Languages / locales:** `fa` (strictly Persian for Release 1)
- **Text direction:** RTL (`rtl`) — combined `postcss-rtlcss` with `safeBothPrefix: true`; Persian digits (`۰–۹` via `Intl.NumberFormat('fa-IR')`) in Persian UI text; `<span lang="en" dir="ltr">` for tickers, API terms, URLs, and emails.
- **Accessibility needs beyond WCAG 2.2 AA:** None specified (default: WCAG 2.2 AA).

## 3. Scope

| Feature | Route | Description | Priority |
| --- | --- | --- | --- |
| Home | `/` | Public landing page explaining the FinLARES Financial Intelligence Engine, JEV Verifier & multi-agent deliberation overview, roadmap/coming-soon teaser for Signal Marketplace & B2B channels, Telegram bot CTA, and general regulatory disclaimer. | must |
| Virtual Analysts | `/analysts` | Directory & profiles of Virtual Analysts with complete, immutable, timestamped signal history (successful, failed, modified, canceled — no cherry-picking), performance metrics, "AI-generated" labels, and risk warnings. | must |
| Risk Assessment | `/risk-assessment` | Interactive questionnaire mapping users to Low, Medium, or High risk profiles, persisted client-side for the experimental portfolio preview. | must |
| Portfolio Dashboard | `/portfolio` | Experimental B2C subscription dashboard showing recommended asset weights tailored to the selected risk profile, plus risk warnings. | must |
| B2B | `/b2b` | Enterprise page presenting the B2B Financial Intelligence API, Customized Financial Intelligence Solutions, and a validated mock lead-gen/contact form. | must |

**Out of scope for the first release:**
- Backend implementation and authentication
- Live trade execution
- Signal Marketplace payment flow
- Direct crypto buy/sell promotion on public pages
- `@ng-bootstrap/ng-bootstrap` and third-party charting libraries (deferred)

## 4. Integrations

| System / service | Purpose | Kind | Docs available? |
| --- | --- | --- | --- |
| None (Release 1 uses typed mock/in-memory adapters) | — | — | N/A |

## 5. Technology preferences

- **Framework:** Angular 22 (standalone, zoneless, `OnPush`, signals, routing, strict TypeScript, `2025` file-name style)
- **CSS framework:** Bootstrap `~5.3.9` + SCSS + `postcss-rtlcss` (combined mode, `safeBothPrefix: true`)
- **Fonts:** `@fontsource-variable/vazirmatn` (self-hosted), fallback `("Vazirmatn", Tahoma, system-ui, sans-serif)`
- **Rendering:** Client-side (`csr`, `--ssr=false`)
- **Hosting / deployment target:** GitHub Pages (`https://<username>.github.io/<repo>/`) with `--base-href` and `public/config.json`
- **Approved extra runtime dependencies:** `bootstrap@~5.3.9`, `@fontsource-variable/vazirmatn`
- **Deferred libraries (do not install yet):** `@ng-bootstrap/ng-bootstrap`, charting libraries

## 6. Design preferences

- **Visual direction:** Trustworthy, analytical, modern fintech
- **Brand primary color:** `#1e3a5f` (deep navy/slate)
- **Brand secondary color:** `#0f766e` (muted teal)
- **Neutral seed:** `#6b7280` (standard status seeds)
- **Fonts:** `Vazirmatn` (self-hosted via `@fontsource-variable/vazirmatn`)
- **Corner style:** `subtle` (`$radius-scale-factor: 0.5`)
- **Density:** `comfortable`
- **Themes:** `light` + `dark` enabled (`default: light`, `user_selectable: true`, `follow_system: true`)
- **Brand assets:** Typographic wordmark `FinLARES` with minimal placeholder mark (no final SVG logo yet)

## 7. Constraints

- **Performance targets:** Blueprint default — initial `700 kB` warn / `1000 kB` error; component styles `4 kB` warn / `8 kB` error
- **Regulatory disclaimers:** Explicit "AI-generated content" badges, risk warnings, and non-advisory disclaimers on `/analysts`, `/risk-assessment`, and `/portfolio`; no crypto buy/sell promotion on public pages
- **Browser support:** `defaults`
- **Fixed routes:** `/`, `/analysts`, `/risk-assessment`, `/portfolio`, `/b2b`

## 8. Open questions

- Final GitHub repository slug for production `--base-href` and Telegram bot URL when ready.
- Final SVG logo assets when available.
