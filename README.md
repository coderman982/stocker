# Stocker

**A modern stock tracker — live quotes, watchlists, market news and AI-powered insights.**

Stocker is a full-stack Next.js app built around real market data. Track stocks, explore interactive charts, follow the news that moves prices, and keep a personal watchlist that is saved to your account.

> Market data by Finnhub · Charts by TradingView · Auth by Better Auth · Database by MongoDB

---

## Features

- **Live market dashboard** — index snapshot cards (S&P 500, Nasdaq 100, Dow Jones, Russell 2000), ticker tape, market overview, heatmap and top stories.
- **Powerful stock search** — instant search with `⌘K` / `Ctrl+K`, powered by Finnhub.
- **Stock detail pages** — live quote header, key statistics, candlestick chart, baseline chart, technical analysis, company profile and financials.
- **Persistent watchlist** — add or remove stocks from any stock page; watchlists are stored per user in MongoDB.
- **Market news** — curated headlines and summaries on the dashboard.
- **Polished auth** — email/password sign-in and sign-up with Better Auth.
- **Buy/sell signals & analysis** — a rules-based score with explainable signals on every stock page, plus an optional Gemini-written research summary.
- **Stock screener** — filter a curated universe by valuation, dividend yield, market cap, industry and signal strength.
- **Price alerts** — set upper/lower price targets and receive email notifications when the market crosses them.
- **AI workflows (optional)** — personalized welcome emails and daily news digests via Inngest + Gemini.
- **Deploy-ready** — configured for GitHub → Vercel with a documented environment variable checklist.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 15](https://nextjs.org/) (App Router, React 19) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui primitives |
| Auth | [Better Auth](https://www.better-auth.com/) |
| Database | MongoDB + Mongoose |
| Market data | [Finnhub](https://finnhub.io/) |
| Charts & widgets | [TradingView](https://www.tradingview.com/widget/) |
| Background jobs | [Inngest](https://www.inngest.com/) |
| AI | Google Gemini (via Inngest) |
| Email | Nodemailer (Gmail SMTP) |

---

## APIs to fetch (what you need)

| API | Required? | What it powers | Environment variable |
| --- | --- | --- | --- |
| **Finnhub** | ✅ Yes (for live data) | Quotes, profiles, search, fundamentals, company news, market news | `FINNHUB_API_KEY` |
| **MongoDB Atlas** | ✅ Yes | User accounts, sessions, watchlists | `MONGODB_URI` |
| **Better Auth secret** | ✅ Yes | Session signing / auth security | `BETTER_AUTH_SECRET` |
| **TradingView embeds** | No key needed | Charts, heatmap, ticker tape, market widgets | — |
| **Google Gemini** | Optional | AI welcome email, news digest and stock analysis | `GEMINI_API_KEY` |
| **Inngest** | Optional | Background jobs, cron digests, price alert checks | `INNGEST_EVENT_KEY`, `INNGEST_SIGNING_KEY` |
| **Gmail SMTP** | Optional | Welcome, digest and price alert emails | `NODEMAILER_EMAIL`, `NODEMAILER_PASSWORD` |
| **Cron secret** | Optional | Protects the Vercel price-alert endpoint | `CRON_SECRET` |

### Finnhub endpoints used by Stocker

| Endpoint | Used for |
| --- | --- |
| `GET /quote` | Real-time price, change, open/high/low/previous close |
| `GET /stock/profile2` | Company name, exchange, logo, industry, market cap |
| `GET /stock/metric?metric=all` | P/E, EPS, beta, 52-week range, dividend yield |
| `GET /search?q=` | Stock search |
| `GET /company-news` | Watchlist / symbol news (Inngest digests) |
| `GET /news?category=general` | Dashboard market news |

Get a free key at **https://finnhub.io/register** (free tier: 60 API calls/minute).

---

## Local setup

### 1. Prerequisites

- Node.js **24.x** (matches Vercel runtime and `engines.node`)
- npm
- A MongoDB Atlas cluster (free tier works)
- A Finnhub API key

### 2. Install

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env.local
```

Fill in at least:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:3000
FINNHUB_API_KEY=your_finnhub_key
MONGODB_URI=mongodb+srv://...
BETTER_AUTH_SECRET=generate_with_openssl_rand_base64_32
BETTER_AUTH_URL=http://localhost:3000
```

Optional (Google sign-in):

```env
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

Google OAuth redirect URI for local development:

```text
http://localhost:3000/api/auth/callback/google
```

Optional (AI emails / background jobs):

```env
GEMINI_API_KEY=
NODEMAILER_EMAIL=
NODEMAILER_PASSWORD=
INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=
```

> The app still renders without a Finnhub key — widgets and navigation work — but live quotes, search results and news will be empty until `FINNHUB_API_KEY` is set.

### 4. Run

```bash
npm run dev
```

Open **http://localhost:3000**, create an account and start adding stocks.

Optional, for background jobs / AI email digests:

```bash
npx inngest-cli@latest dev
```

---

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_URL` | ✅ | Public URL of the app. Use your Vercel URL in production. |
| `FINNHUB_API_KEY` | ✅ | Finnhub API key (server-side). |
| `FINNHUB_BASE_URL` | — | Defaults to `https://finnhub.io/api/v1`. |
| `MONGODB_URI` | ✅ | MongoDB Atlas connection string. |
| `BETTER_AUTH_SECRET` | ✅ | Random secret for Better Auth. |
| `BETTER_AUTH_URL` | ✅ | Auth base URL. Must match the deployed URL in production. |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth client ID; enables “Continue with Google”. |
| `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth client secret. |
| `GEMINI_API_KEY` | Optional | Enables AI-generated email content. |
| `NODEMAILER_EMAIL` | Optional | Gmail address used to send email. |
| `NODEMAILER_PASSWORD` | Optional | Gmail **App Password** (not your normal password). |
| `INNGEST_EVENT_KEY` | Optional | Inngest event key (production). |
| `INNGEST_SIGNING_KEY` | Optional | Inngest signing key (production). |
| `CRON_SECRET` | Optional | Bearer token required by `/api/alerts/check` in production. |

---

## Deploy to GitHub → Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Stocker"
```

Create an empty repository named `stocker` on GitHub, then:

```bash
git branch -M main
git remote add origin https://github.com/<your-username>/stocker.git
git push -u origin main
```

Or with the GitHub CLI:

```bash
gh repo create stocker --public --source=. --remote=origin --push
```

### 2. Import on Vercel

1. Go to **https://vercel.com/new** and import the `stocker` repository.
2. Framework preset: **Next.js** (auto-detected).
3. Build command: `npm run build` · Output: `.next` (defaults).
4. Add the environment variables from the table above.
5. Click **Deploy**.

### 3. Finish production configuration

After the first deployment:

1. Copy your production URL (e.g. `https://stocker.vercel.app`).
2. In Vercel → **Settings → Environment Variables**, set:
   - `NEXT_PUBLIC_BASE_URL=https://your-app.vercel.app`
   - `BETTER_AUTH_URL=https://your-app.vercel.app`
3. Optional — Google sign-in: create an OAuth client in Google Cloud Console and add:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - Authorized redirect URI: `https://your-app.vercel.app/api/auth/callback/google`
4. Redeploy (Deployments → ⋯ → Redeploy) so auth cookies, OAuth callbacks and email links use the production URL.
5. In **MongoDB Atlas → Network Access**, allow `0.0.0.0/0` (serverless functions use dynamic IPs).
6. Optional — Inngest: add `INNGEST_EVENT_KEY` and `INNGEST_SIGNING_KEY`, then sync your app at:
   `https://your-app.vercel.app/api/inngest`.

### Deployment checklist

- [ ] `FINNHUB_API_KEY` added in Vercel
- [ ] `MONGODB_URI` added and Atlas network access configured
- [ ] `BETTER_AUTH_SECRET` is a long random string
- [ ] `BETTER_AUTH_URL` + `NEXT_PUBLIC_BASE_URL` point to the production domain
- [ ] Redeployed after updating URLs
- [ ] (Optional) Google OAuth keys added and production callback URI whitelisted
- [ ] (Optional) Inngest keys added and app synced
- [ ] (Optional) Gmail App Password configured for email

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run test:db` | Test the MongoDB connection |

---

## Project structure

```text
app/
  (auth)/             Sign-in / sign-up pages + auth shell
  (root)/             Protected app shell
    page.tsx          Dashboard
    browse/           Stocks by country
    screen/           Stock screener
    stocks/[symbol]/  Stock detail page with analysis + alerts
    watchlist/        Saved watchlist
    alerts/           Price alert manager
  api/inngest/        Inngest handler
  api/alerts/check/   Cron endpoint for price alerts
components/
  alerts/             Alert form and list
  analysis/           Signal badge and analysis panel
  dashboard/          Index cards, market news
  forms/              Auth form fields
  ui/                 shadcn/ui primitives
lib/
  actions/            Server actions (auth, Finnhub, watchlist, analysis, alerts)
  better-auth/        Better Auth config
  alerts.server.ts    Server-only alert lookup and trigger checks
  analysis.ts         Rules-based buy/sell signal engine
  finnhub.ts          Finnhub data layer
  screener.ts         Screener universe and filters
  inngest/            Background functions + prompts
  nodemailer/         Email transport + templates
  users.server.ts     Server-only user lookup for Inngest
  watchlist.server.ts Server-only watchlist lookup for Inngest
database/             Mongoose connection + models (watchlist, alerts)
middleware.ts         Root route protection
```

---

## Notes

- **Free Finnhub tier** is rate-limited (60 calls/min). Stocker caches responses (60s quotes, 1h profiles/metrics, 5min news) to stay well within limits.
- **TradingView widgets** are loaded from TradingView's CDN and require no API key.
- **Watchlist and alerts persistence** requires MongoDB; guest users can browse but cannot save alerts.
- **Price alerts** are checked by an Inngest cron every 30 minutes when Inngest is configured, and once daily by Vercel Cron via `/api/alerts/check`. Set `CRON_SECRET` in production to protect that endpoint.
- **AI analysis** needs `GEMINI_API_KEY`; without it the explainable rules-based summary is shown instead.
- **Signals and screener results** are educational estimates from public data and are **not financial advice**.

---

## License

MIT
