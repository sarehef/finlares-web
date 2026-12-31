# FinLARES Web

پلتفرم تصمیم‌یاری سرمایه‌گذاری و مدیریت سبد مبتنی بر هوش مصنوعی عامل‌محور (**FinLARES / فین‌لارس**) — نسخه وب فارسی (`fa` / `rtl`).

**FinLARES** is a Persian (`fa`/`rtl`) Pure-AI financial intelligence web platform combining a visual public landing experience, Signal Marketplace, risk-tailored portfolio dashboard, dual-role Investor & Analyst workspace, enterprise B2B offerings, and an interactive Product Lab for accelerator evaluators.

> **سلب مسئولیت / Disclaimer:** تمامی خروجی‌های این نسخه نمایشی مبتنی بر داده‌های شبیه‌سازی‌شده (mock) و تولیدشده با هوش مصنوعی هستند و توصیه سرمایه‌گذاری، سبدگردانی یا تضمین بازده محسوب نمی‌شوند.

## Stack

- **Angular 22** (standalone, zoneless, `OnPush`, signals, lazy-loaded routing with `withComponentInputBinding()`, CSR / no SSR, Vitest)
- **Bootstrap 5.3** configured via Sass design tokens (`src/styles/config/_project.scss` & `src/styles/project/_surfaces.scss`)
- **RTL:** `postcss-rtlcss` (combined mode, `safeBothPrefix: true`) + logical CSS properties
- **Typography:** Self-hosted `Vazirmatn Variable` (`@fontsource-variable/vazirmatn`) + `Intl.NumberFormat('fa-IR')`
- **Themes:** Institutional dark fintech theme (`dark`), plus role-scoped dual portal accents inside `/profile` — Soft Emerald (`#4CC38A`) for Investor mode and Deep Indigo (`#8B7CF6`) for Analyst mode.

## Routes

| Route | Persian Title | Description |
| --- | --- | --- |
| `/` | فین‌لارس | Full-bleed 50/50 Hero (`Fin \| LARES`) + Live Market Prices ticker band |
| `/analysts` & `/analysts/:id` | بازارکده سیگنال | Signal Marketplace with filters, single-signal cart selection, immutable histories, and pinned clicked signal card (`?signal=<id>`) at the top of `/analysts/:id` |
| `/risk-assessment` | پرسشنامه ریسک‌سنجی | Interactive 5-question risk assessment mapping to `low` / `medium` / `high` (persisted in `localStorage`) |
| `/portfolio` | سبد سرمایه‌گذاری | Risk-tailored portfolio allocation dashboard (stacked bar, weights, table, automatic constraint checks) |
| `/pricing` | تعرفه‌ها و پلن‌های دسترسی | 3 unified subscription cards (`پایه`, `حرفه‌ای`, `پلاتینیوم`) with integrated `✓`/`✕` comparison checklists and inline 1/3/6-month cart buttons, plus single-signal & enterprise cards |
| `/b2b` | راهکارهای سازمانی | Focused enterprise solutions: Token-Based Financial Intelligence API & Enterprise Copy-Trading Plugin (e.g., «کرسی») + validated demo inquiry form |
| `/copy-trader` | کپی‌تریدر | Risk-controlled Copy Trading preview for retail early-access and enterprise plugin link |
| `/catalog` | آزمایشگاه محصول | Header-accessible interactive demo hub for accelerator judges and technical evaluators |
| `/feed` | فید و مقالات | Searchable, filterable market news and analytical articles with bookmarks |
| `/profile` | پنل کاربری و تحلیلگر | Guarded dual-role workspace (Emerald Investor portal & Indigo Analyst portal with qualification tracker and Signal Studio) |
| `/auth` | ورود / ثبت‌نام | Mock client-side sign-in and registration flow for accessing `/profile` |
| `/cart` | سبد خرید | Client-side cart preview for selected subscription plans and single signals |
| `/about` | درباره فین‌لارس | Principles, audited ledger preview, plain-Persian Agentic AI overview, and founding team |
| `/contact` | تماس با ما | Public inquiry form and official contact channels |
| `/terms` | قوانین و مقررات | Terms of use, AI-generated content policy, and non-advisory disclosures |
| `/support` | پشتیبانی | Help center and retail/enterprise support links |

## Local Development

Prerequisites: Node.js `>= 22` (CI uses Node 24) and npm.

```bash
npm ci
npm start                    # Dev server at http://localhost:4200
npm run build                # Production build in dist/finlares-web
npm run lint                 # ESLint check
npx ng test --watch=false    # Run Vitest unit tests
```

## GitHub Pages Deployment

Pushes to `main` (or manual `workflow_dispatch`) run [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

1. Installs dependencies with `npm ci` on Node.js 24.
2. Runs `npx ng build --configuration production --base-href "/<repo>/"`.
3. Copies `index.html` to `404.html` and creates `.nojekyll` so SPA routes work on direct navigation.
4. Deploys via `actions/upload-pages-artifact` and `actions/deploy-pages`.

### Subpath / Runtime Config Note

- `src/index.html` uses `<base href="/" />`, which `--base-href` updates automatically at build time.
- Navigation uses Angular `routerLink`, and `favicon.ico` uses a relative path (`href="favicon.ico"`).
- `public/config.json` is included as a runtime configuration placeholder for future API integration.

## Project Configuration & Governance

- Project decisions: [project.config.yaml](project.config.yaml)
- Project brief: [docs/project-brief.md](docs/project-brief.md)
- Agent guidelines: [AGENTS.md](AGENTS.md)
