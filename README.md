# FinLARES Web

پلتفرم پشتیبانی تصمیم‌گیری سرمایه‌گذاری و مدیریت سبد مبتنی بر هوش مصنوعی **FinLARES** — نسخه وب فارسی (`fa` / `rtl`).

**FinLARES** is a Persian (`fa`/`rtl`) web platform combining a public product overview with an experimental investment decision-support & portfolio management dashboard.

> **سلب مسئولیت / Disclaimer:** تمامی خروجی‌های این نسخه آزمایشی (`MVP`) مبتنی بر داده‌های شبیه‌سازی‌شده (mock) و تولیدشده با هوش مصنوعی هستند و توصیه سرمایه‌گذاری، سبدگردانی یا تضمین بازده محسوب نمی‌شوند.

## Stack

- **Angular 22** (standalone, zoneless, `OnPush`, signals, routing, CSR / no SSR, Vitest)
- **Bootstrap 5.3** configured via Sass tokens (`src/styles/config/_project.scss`)
- **RTL:** `postcss-rtlcss@6.0.0` (combined mode, `safeBothPrefix: true`) + logical CSS properties
- **Typography:** Self-hosted `Vazirmatn` (`@fontsource-variable/vazirmatn`) + `Intl.NumberFormat('fa-IR')`
- **Themes:** Light (default) & Dark via `data-bs-theme`

## Routes

| Route | Persian Title | Description |
| --- | --- | --- |
| `/` | خانه | Public landing page: Financial Intelligence Engine, `JEV Verifier`, `Multi-Agent Deliberation`, roadmap, regulatory disclaimer |
| `/analysts` | تحلیلگران مجازی | Virtual AI analysts directory + complete immutable signal history (`موفق`, `ناموفق`, `اصلاح‌شده`, `لغوشده`) with filters |
| `/risk-assessment` | ریسک‌سنجی | Interactive 5-question risk assessment mapping to `low` / `medium` / `high` (stored in `localStorage`) |
| `/portfolio` | سبد سرمایه‌گذاری | Experimental B2C portfolio allocation dashboard tailored to the selected risk profile + `JEV Verifier` checks |
| `/b2b` | راهکارهای سازمانی | Planned Phase 3–4 B2B Financial Intelligence API & Customized Solutions + mock inquiry form |

## Local Development

Prerequisites: Node.js `>= 22` (CI uses Node 24) and npm.

```bash
npm ci
npm start          # Dev server at http://localhost:4200
npm run build      # Production build in dist/finlares-web/browser
npx ng test --watch=false   # Run Vitest unit tests
```

## GitHub Pages Deployment

Pushes to `main` (or manual `workflow_dispatch`) run [.github/workflows/deploy.yml](.github/workflows/deploy.yml):

1. Installs dependencies with `npm ci` on Node.js 24.
2. Runs `npx ng build --configuration production --base-href "/<repo>/"`.
3. Copies `index.html` to `404.html` and creates `.nojekyll` so SPA routes (`/analysts`, `/risk-assessment`, `/portfolio`, `/b2b`) work on direct navigation.
4. Deploys via `actions/upload-pages-artifact` and `actions/deploy-pages`.

**One-time repository setup:** Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

### Subpath / Runtime Config Note

- `src/index.html` uses `<base href="/" />`, which `--base-href` updates automatically at build time.
- Navigation uses Angular `routerLink`, and `favicon.ico` uses a relative path (`href="favicon.ico"`).
- `public/config.json` is included as a runtime configuration placeholder for future API integration. When wiring a live backend under a subpath, load it via relative `./config.json` and configure the full `apiBaseUrl` for the deployment.

## Project Configuration & Governance

- Project decisions: `project.config.yaml`
- Project brief: `docs/project-brief.md`
- Agent guidelines: `AGENTS.md`
