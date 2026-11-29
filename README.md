<div align="center">

<img src="docs/branding/banner/cliq-readme-banner.png" alt="CLIQ — Money Made Simple. In Your Language. Smarter decisions. Brighter futures." width="100%" />

<br />
<br />

**Know which card to use, what it really earns, and what your spending says about your money.**

CLIQ is a credit-card intelligence platform for Indian cardholders. It turns scattered reward rules, caps, exclusions and offers into one exact answer for each purchase, and explains it in English, Hindi or Kannada.

<br />

<img alt="Next.js" src="https://img.shields.io/badge/Next.js-14.2-0B202A?style=flat-square&logo=nextdotjs&logoColor=white&labelColor=020B12" />
<img alt="React" src="https://img.shields.io/badge/React-18.3-0B202A?style=flat-square&logo=react&logoColor=00E5E5&labelColor=020B12" />
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-0B202A?style=flat-square&logo=typescript&logoColor=3178C6&labelColor=020B12" />
<img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3.4-0B202A?style=flat-square&logo=tailwindcss&logoColor=00F5C8&labelColor=020B12" />
<img alt="FastAPI" src="https://img.shields.io/badge/FastAPI-Python_3.12-0B202A?style=flat-square&logo=fastapi&logoColor=00D69B&labelColor=020B12" />
<img alt="SQLAlchemy" src="https://img.shields.io/badge/SQLAlchemy-2_async-0B202A?style=flat-square&logo=sqlalchemy&logoColor=white&labelColor=020B12" />
<img alt="Database" src="https://img.shields.io/badge/SQLite_·_PostgreSQL-Supabase_ready-0B202A?style=flat-square&logo=postgresql&logoColor=00E5E5&labelColor=020B12" />
<img alt="Gemini" src="https://img.shields.io/badge/Gemini-optional_·_consent_gated-0B202A?style=flat-square&logo=googlegemini&logoColor=00F5C8&labelColor=020B12" />
<img alt="Tests" src="https://img.shields.io/badge/backend_tests-75-0B202A?style=flat-square&logo=pytest&logoColor=00D69B&labelColor=020B12" />

<br />

[**Repository**](https://github.com/Dhruv-vm/AI-Driven-Financial-Insights-and-Credit-Card-Reward-Optimization-Platform) &nbsp;·&nbsp;
[Product tour](#product-experience) &nbsp;·&nbsp;
[How it works](#how-cliq-works) &nbsp;·&nbsp;
[Quick start](#getting-started) &nbsp;·&nbsp;
[API](#api) &nbsp;·&nbsp;
[Documentation](#documentation)

</div>

<br />

> [!NOTE]
> CLIQ is in **active development**. It runs fully on a laptop with SQLite and an on-device assistant engine; no paid services are needed. Card rules and offers shown in screenshots are sample data that the app seeds itself. CLIQ is not a financial adviser and does not connect to bank accounts.

<br />

<table>
<tr>
<td valign="top" width="33%">

**Product**<br />
[What is CLIQ?](#what-is-cliq)<br />
[Identity](#the-identity-behind-cliq)<br />
[Product experience](#product-experience)<br />
[Core capabilities](#core-capabilities)<br />
[How CLIQ works](#how-cliq-works)

</td>
<td valign="top" width="33%">

**Engineering**<br />
[Technology](#technology)<br />
[Architecture](#architecture)<br />
[API](#api)<br />
[Security and privacy](#security-and-privacy)<br />
[Testing](#testing)

</td>
<td valign="top" width="33%">

**Build and run**<br />
[Project structure](#project-structure)<br />
[Getting started](#getting-started)<br />
[Configuration](#configuration)<br />
[Limitations](#limitations) · [Roadmap](#roadmap)<br />
[Contributing](#contributing) · [License](#license)

</td>
</tr>
</table>

<br />

<img src="docs/branding/banner/band-product.png" alt="01 · The product — Every card, every rupee, in one clear view." width="100%" />

## What is CLIQ?

**The problem.** An Indian cardholder with three or four credit cards is juggling dozens of rules: 5% on one merchant but only up to ₹1,000 a month, 1% everywhere else, nothing on fuel, rewards in points worth ₹0.25 each, an annual fee waived only above a spend threshold, and a stream of bank and network offers that expire weekly. That information lives in PDFs, bank pages and promotional emails. Most people simply use whichever card is on top, and leave real money on the table.

**What CLIQ does.** CLIQ keeps a structured model of every card in your wallet: reward rules, merchant accelerators, caps, minimum spends, exclusions, benefits and fees. For any purchase it computes, card by card, exactly what you would earn, including verified offers that apply, and ranks the result. Around that engine it gives you spending analytics, a financial-health view (subscriptions, fees against rewards, a 30-day outlook), offer discovery, and a document workbench that reads card terms from PDFs for your review.

**How it stays trustworthy.** Every rupee figure in CLIQ comes from deterministic Python code using exact `Decimal` arithmetic, never from a language model. The AI assistant only *explains* results that the engine has already calculated. It runs on-device by default, and an external model (Google Gemini) is used only when you explicitly opt in, through a privacy gateway that redacts and minimises everything sent.

<br />

## The Identity Behind CLIQ

CLIQ looks like a premium fintech product: cinematic midnight surfaces, one cyan-to-emerald signal colour, and generous space. The spark mark from the app's navigation bar anchors the identity.

<img src="docs/branding/identity/cliq-logo-sheet.png" alt="The CLIQ wordmark with the spark mark, and the mark at three sizes" width="100%" />

<br />

<img src="docs/branding/identity/cliq-palette.png" alt="CLIQ colour palette: Midnight #020B12, Deep Teal #071923, Surface #0B202A, Border #133240, CLIQ Cyan #00E5E5, Turquoise #00F5C8, Emerald #00D69B, White #FFFFFF, Mist #A9BBC5" width="100%" />

<sub>The README identity palette. The application's current Tailwind theme (`frontend/tailwind.config.ts`) uses a closely related emerald-led variant from its "liquid glass" redesign. All branding sources are editable SVGs in <a href="docs/branding/"><code>docs/branding/</code></a>.</sub>

<br />
<br />

<img src="docs/branding/banner/band-experience.png" alt="02 · The experience — From sign-up to the best card for every purchase." width="100%" />

## Product experience

The Next.js app has **18 page routes**. Each screen below is a capture of the running application (desktop, 1440 × 900) with the app's own sample portfolio loaded.

<img src="docs/branding/screenshots/dashboard.png" alt="CLIQ Command Center dashboard: registered cards, rewards realised, reward efficiency, financial health score, a purchase optimizer and recent transactions" width="100%" />

<sub><b>Command Center</b> (<code>/dashboard</code>): portfolio KPIs, an inline purchase optimizer, active cards, recent transactions and a one-click sample portfolio for new accounts.</sub>

<br />
<br />

### User journeys

| Journey | Screens | What the user does |
| :--- | :--- | :--- |
| **Get started** | `/` · `/register` · `/login` · `/onboarding` | Create an account, choose English, Hindi or Kannada, and set up a first portfolio. |
| **Build the wallet** | `/cards` · `/cards/new` · `/cards/compare` | Add cards from a catalogue or by hand (rules, caps, exclusions, benefits, fees), browse them as a card fan, and compare two or more side by side. |
| **Decide at checkout** | `/optimization` · `/offers` | Enter amount, category, merchant and channel; get the best card with a full calculation breakdown and any matching verified offer. Browse and filter offers. |
| **Understand spending** | `/transactions` · `/analytics` · `/financial-health` | Record spends, see category and merchant breakdowns, realised rewards and leakage, subscriptions, fee break-even and a 30-day outlook. |
| **Ask and verify** | `/assistant` · `/documents` | Ask questions in three languages; manage AI consent from the assistant's Governance panel. Upload a card-terms PDF and approve the extracted rules before they take effect. |
| **Account and governance** | `/profile` · `/settings` · `/admin/offers` | Profile, language and currency; optimisation preferences; and, for administrators, the offer review desk. |

<details>
<summary><b>Screen gallery</b>: ten more screens from the running app</summary>
<br />
<table>
<tr>
<td width="50%"><img src="docs/branding/screenshots/landing.png" alt="Landing page" /><br /><sub><b>Landing</b> (<code>/</code>): product introduction with language switcher.</sub></td>
<td width="50%"><img src="docs/branding/screenshots/cards.png" alt="Card collection" /><br /><sub><b>Card collection</b> (<code>/cards</code>): interactive card fan with fees, waivers and per-category multipliers.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/branding/screenshots/optimization.png" alt="Purchase intelligence" /><br /><sub><b>Purchase intelligence</b> (<code>/optimization</code>): best card, matched coupon and the net benefit breakdown.</sub></td>
<td width="50%"><img src="docs/branding/screenshots/compare.png" alt="Card comparison" /><br /><sub><b>Card comparison</b> (<code>/cards/compare</code>): fees, break-even spend and a category yield matrix.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/branding/screenshots/analytics.png" alt="Spending analytics" /><br /><sub><b>Spending analytics</b> (<code>/analytics</code>): totals, realised rewards, leakage, category and merchant views.</sub></td>
<td width="50%"><img src="docs/branding/screenshots/financial-health.png" alt="Financial health" /><br /><sub><b>Financial health</b> (<code>/financial-health</code>): health index, 30-day forecast, subscriptions and fee reviews.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/branding/screenshots/offers.png" alt="Offers and promotions" /><br /><sub><b>Offers</b> (<code>/offers</code>): verified and sample offers with eligibility, minimum spend and codes.</sub></td>
<td width="50%"><img src="docs/branding/screenshots/assistant.png" alt="Multilingual assistant" /><br /><sub><b>Assistant</b> (<code>/assistant</code>): answers grounded in your verified cards; local engine by default.</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/branding/screenshots/documents.png" alt="Document intelligence" /><br /><sub><b>Document intelligence</b> (<code>/documents</code>): PDF upload and the verification workbench.</sub></td>
<td width="50%"><img src="docs/branding/screenshots/settings.png" alt="Settings and security" /><br /><sub><b>Settings</b> (<code>/settings</code>): security overview and optimisation preferences.</sub></td>
</tr>
</table>
<sub>Screens not pictured yet: <code>/login</code>, <code>/register</code>, <code>/onboarding</code>, <code>/cards/new</code>, <code>/transactions</code>, <code>/profile</code> and <code>/admin/offers</code>. New captures go in <a href="docs/branding/screenshots/"><code>docs/branding/screenshots/</code></a>.</sub>
</details>

<br />

## Core capabilities

<table>
<tr>
<td width="50%" valign="top"><b>Card portfolio management</b><br />Cards with network, variant, fees, renewal waivers and billing cycle; reward rules per category or merchant pattern; benefits such as lounge access with estimated annual value. Duplicate detection and per-user ownership on every query.</td>
<td width="50%" valign="top"><b>Reward optimization engine</b><br />Exact <code>Decimal</code> evaluation of every card for a transaction: merchant accelerators, category and catch-all rules, exclusions, minimum spend, per-transaction and monthly caps, points-to-rupee conversion, inactive cards, ranked with fee-aware tie-breaking.</td>
</tr>
<tr>
<td width="50%" valign="top"><b>Spending analytics</b><br />Category and merchant breakdowns, monthly velocity, realised rewards and reward leakage computed from recorded transactions.</td>
<td width="50%" valign="top"><b>Financial health</b><br />Recurring-subscription detection, annual-fee versus earned-reward reviews, a 0–100 health index and a 30-day spending and reward outlook.</td>
</tr>
<tr>
<td width="50%" valign="top"><b>Offer discovery and ingestion</b><br />A registry of eight sources (HDFC, ICICI, Axis, SBI Card, RuPay/NPCI, Swiggy, Blinkit, partner feed) and five ingestion channels: public HTML that respects robots.txt and WAF blocks, PDF circulars, partner feeds, manual entry and documents. Offers are normalised, hashed and versioned.</td>
<td width="50%" valign="top"><b>Offer verification desk</b><br />Admin review queue with approve, reject and edit, material-change detection that forces re-verification, quarantine when a source fails, freshness tracking, failure logs with retry back-off, and a full audit trail. Unverified or quarantined offers never reach recommendations.</td>
</tr>
<tr>
<td width="50%" valign="top"><b>Document intelligence</b><br />Upload card terms or statements as PDF (10 MB, magic-byte checked). Text is extracted with PyMuPDF, reward rules and benefits are drafted, and nothing activates until the user verifies it.</td>
<td width="50%" valign="top"><b>Multilingual assistant</b><br />English, Hindi and Kannada. A deterministic grounded engine answers from your verified card data; Gemini can phrase richer answers only with explicit, granular consent.</td>
</tr>
<tr>
<td width="50%" valign="top"><b>Privacy gateway and consent</b><br />The single path to any external AI: task allow-list, PII redaction (card numbers, CVV/OTP/PIN, Aadhaar, PAN, account numbers, tokens), consent checks, context minimisation, prompt-injection defence and PII-free audit logs.</td>
<td width="50%" valign="top"><b>Secure authentication</b><br />bcrypt password hashing, signed JWT bearer tokens, role-based admin endpoints, rate limiting, CORS allow-listing and security headers.</td>
</tr>
</table>

<br />

## How CLIQ works

### A · User journey

```mermaid
flowchart LR
    A([Visit CLIQ]) --> B[Register or sign in]
    B --> C[Onboarding<br/>language and portfolio]
    C --> D[Add cards<br/>catalogue · manual · PDF]
    D --> E{About to pay?}
    E -->|Yes| F[Reward optimization<br/>best card and offer]
    E -->|Review| G[Transactions and analytics]
    G --> H[Financial health<br/>fees · subscriptions · outlook]
    F --> I[Ask the assistant<br/>EN · हिन्दी · ಕನ್ನಡ]
    H --> I
    I --> D
```

### B · System at a glance

```mermaid
flowchart LR
    U((Cardholder)) --> FE["Next.js 14 app<br/>React 18 · Tailwind"]
    ADM((Admin)) --> FE
    FE -- "REST + JWT bearer" --> API["FastAPI<br/>/api/v1"]
    API --> ENG["Deterministic engines<br/>rewards · analytics · health"]
    API --> OFF["Offer intelligence<br/>registry · channels · review"]
    API --> DOC["Document intelligence<br/>PyMuPDF · pypdf"]
    API --> GW["Privacy gateway"]
    ENG & OFF & DOC & GW --> DB[("SQLite (local)<br/>PostgreSQL / Supabase")]
    GW -. "opt-in, redacted" .-> LLM["Google Gemini"]
    OFF -. "public pages, robots.txt" .-> WEB["Bank and merchant sites"]
```

### C · Reward optimization pipeline

Deterministic from start to finish. No model is involved in producing a number.

```mermaid
flowchart TD
    IN["Purchase<br/>amount · category · merchant · channel"] --> CARDS[Load the user's active cards and rules]
    CARDS --> LOOP{For each card}
    LOOP --> EX{Excluded category<br/>or inactive card?}
    EX -- yes --> ZERO[Reward = ₹0 with reason]
    EX -- no --> RULE["Pick rule: merchant pattern,<br/>then category, then catch-all"]
    RULE --> MIN{Minimum spend met?}
    MIN -- no --> ZERO
    MIN -- yes --> CALC["Decimal maths<br/>cashback % or points × point value"]
    CALC --> CAP["Apply per-transaction cap<br/>and remaining monthly cap"]
    CAP --> OFFER["Add verified, non-quarantined<br/>offers the card is eligible for"]
    ZERO --> RANK
    OFFER --> RANK["Rank by net benefit,<br/>tie-break on lower annual fee"]
    RANK --> OUT[Best card, full breakdown,<br/>alternatives]
    OUT -. "numbers already final" .-> EXPL[Optional explanation layer]
```

### D · AI assistant and document intelligence

The assistant and the document parser never decide a number. External AI is off until the user turns it on.

```mermaid
flowchart TD
    Q[User question] --> GW{Privacy gateway}
    GW --> T[1 · Task allow-list]
    T --> R[2 · Redact PAN · CVV · OTP · Aadhaar · accounts]
    R --> C{3 · Consent granted?}
    C -- "no (default)" --> LOCAL["Local grounded engine<br/>answers from verified data · EN/HI/KN"]
    C -- yes --> M[4 · Minimise context<br/>aggregates only, per consent toggles]
    M --> S[5 · Sanitise prompt · injection checks]
    S --> P[6 · Gemini generateContent]
    P -- "error, timeout, retired model" --> LOCAL
    P --> V[7 · Bound and validate output]
    V --> AUD[8 · PII-free audit log]
    LOCAL --> AUD
    AUD --> A[Answer]

    PDF[Card terms PDF] --> CHK[Size and %PDF magic-byte check]
    CHK --> X[PyMuPDF text extraction]
    X --> DR[Rule and benefit drafts]
    DR --> HV{User verifies?}
    HV -- approve --> ACT[Rules become active for the engine]
    HV -- edit or reject --> DR
```

<br />

<img src="docs/branding/banner/band-engineering.png" alt="03 · Engineering — Deterministic money. Explainable AI." width="100%" />

## Technology

Versions below are those declared in the dependency files and the versions resolved by a clean install on 2026-11-29 (`frontend/package-lock.json` pins the frontend; the backend's `requirements.txt` declares minimums).

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js 14.2.4 (App Router, `output: standalone`) · React 18.3.1 · TypeScript 5.9 · Tailwind CSS 3.4 · Recharts 2.15 · Framer Motion 11.18 · Lucide React 0.395 · `clsx`, `tailwind-merge` |
| **Backend** | Python 3.12 · FastAPI (≥ 0.111; 0.165 resolved) · Uvicorn (standard) · Pydantic v2 + pydantic-settings · `python-multipart` |
| **Database** | SQLAlchemy 2 async ORM · `aiosqlite` for local SQLite · `asyncpg` for PostgreSQL / Supabase · `supabase/migrations/001_initial_schema.sql` with row-level security policies |
| **Authentication** | `bcrypt` password hashing · `python-jose` HS256 JWTs · FastAPI `HTTPBearer` dependencies |
| **AI / LLM** | Google Gemini REST API (`gemini-2.5-flash` default), called with `httpx` only from the privacy gateway · deterministic multilingual fallback engine · `mock` provider for tests |
| **Document processing** | PyMuPDF (card terms and statements) · `pypdf` (admin offer circulars) |
| **Analytics** | Pure-Python `Decimal` engines for rewards, spending and financial health · Recharts on the client |
| **Testing** | pytest · pytest-asyncio · pytest-mock · `httpx` · TypeScript compiler · Next.js production build |
| **Infrastructure** | Dockerfiles for both services (`python:3.12-slim`, `node:20-alpine`) · `docker-compose.yml` |

<sub><code>scikit-learn</code> and <code>numpy</code> are declared in <code>requirements.txt</code> but are not imported by application code today.</sub>

<br />

## Architecture

```mermaid
flowchart TB
    subgraph Client["Browser"]
        UI["Next.js pages<br/>app/*"]
        LIB["lib/api.ts<br/>fetch + Bearer token"]
        I18N["lib/i18n.tsx<br/>EN · HI · KN"]
        UI --> LIB
        UI --> I18N
    end

    subgraph API["FastAPI · app/main.py"]
        MW["Middleware<br/>security headers · rate limit · CORS"]
        R1["auth · profile"]
        R2["cards · transactions"]
        R3["optimization · analytics"]
        R4["offers · admin/offers"]
        R5["documents"]
        R6["assistant · privacy"]
        DEP["security/dependencies.py<br/>get_current_user · require_admin"]
        MW --> R1 & R2 & R3 & R4 & R5 & R6
        R1 & R2 & R3 & R4 & R5 & R6 --> DEP
    end

    subgraph Services["app/services"]
        RE["reward_optimization/engine.py"]
        FH["financial_health/health_engine.py"]
        OS["offers/<br/>source_registry · discovery_pipeline ·<br/>ingestion_engine · normalization · channels/"]
        DI["document_intelligence/<br/>parser.py · circular_parser.py"]
        LA["language_intelligence/assistant.py"]
        PG["privacy/privacy_gateway.py"]
    end

    DB[("SQLAlchemy async<br/>18 tables")]
    GEM["Google Gemini"]
    SRC["Public offer sources"]

    LIB -- "HTTPS JSON · /api/v1" --> MW
    R2 --> RE
    R3 --> RE & FH
    R4 --> OS
    R5 --> DI
    R6 --> LA --> PG
    OS --> DI
    RE & FH & OS & DI & PG --> DB
    PG -. "consented, redacted" .-> GEM
    OS -. "robots.txt aware" .-> SRC
```

**Frontend to backend.** Pages call the API through `lib/api.ts`, which reads `NEXT_PUBLIC_API_URL` (default `http://localhost:8000/api/v1`) and attaches the JWT from `localStorage` as a bearer token. `next.config.mjs` also proxies `/api/v1/*` to the backend (`CLIQ_BACKEND_ORIGIN`, default `http://127.0.0.1:8000`) for same-origin deployments.

**API routing.** `app/main.py` mounts ten routers under `/api/v1` plus `/health` and `/api/v1/categories`. On startup it creates tables, applies lightweight SQLite column migrations, and seeds categories, offer sources, sample offers and a development admin.

**Services.** Business logic lives in `app/services`; routers stay thin. The reward engine is pure and synchronous, so it is easy to test. Offer ingestion runs through pluggable channels that share one normaliser.

**Data.** 18 SQLAlchemy models (`app/models/entities.py`): profiles, cards, reward rules, benefits, categories, transactions, uploaded documents, extracted data, reward analyses, preferences, audit logs, offers, offer audit logs, offer sources, source failures, admin offer documents, AI consents and AI request audit logs. Every user-owned query filters by the authenticated user's id.

**Security and privacy boundaries.** Authentication is enforced per route by dependencies; admin routes require the `ADMIN` role. The privacy gateway is the only code path allowed to contact an external model, and the offer channels are the only code paths that fetch third-party pages.

<br />

## API

Interactive documentation is generated by FastAPI:

- **Swagger UI**: <http://localhost:8000/docs>
- **ReDoc**: <http://localhost:8000/redoc>
- **OpenAPI JSON**: <http://localhost:8000/openapi.json> (40 paths, 47 operations)

<img src="docs/branding/screenshots/swagger.png" alt="CLIQ API in Swagger UI, grouped by module" width="100%" />

| Module | Prefix | Key endpoints |
| :--- | :--- | :--- |
| System | `/` | `GET /health` · `GET /api/v1/categories` |
| Auth and profile | `/api/v1` | `POST /auth/register` · `POST /auth/login` · `GET`/`PUT /profile` |
| Cards | `/api/v1/cards` | `GET` · `POST` · `GET`/`PUT`/`DELETE /{card_id}` |
| Transactions | `/api/v1/transactions` | `GET` · `POST` · `DELETE /{transaction_id}` |
| Optimization | `/api/v1/optimization` | `POST /recommend` · `POST /compare` |
| Analytics | `/api/v1/analytics` | `GET /spending` · `GET /rewards` · `GET /financial-health` |
| Documents | `/api/v1/documents` | `POST /upload` · `GET` · `GET /{id}` · `POST /{id}/verify` |
| Assistant | `/api/v1/assistant` | `POST /chat` |
| Privacy | `/api/v1/privacy` | `GET`/`PUT /consent` · `GET /audit-logs` · `GET /data-minimization-rules` |
| Offers | `/api/v1/offers` | `GET` · `GET /{offer_id}` · `POST` |
| Admin offers | `/api/v1/admin/offers` | `GET /review-queue` · `POST /{id}/approve` · `POST /{id}/reject` · `PUT /{id}` · `POST /{id}/reverification` · `GET /{id}/audit-trail` · `POST /sync-discovery` · `GET /sources` · `POST /sources/{id}/probe` · `POST /sources/probe-all` · `GET /failures` · `POST /upload-circular` · `GET /documents` · `POST /partner-feed` · `POST /manual` |

<details>
<summary><b>Example</b>: register, add a card and get a recommendation with <code>curl</code></summary>

```bash
API=http://localhost:8000/api/v1

TOKEN=$(curl -s -X POST $API/auth/register -H 'Content-Type: application/json' \
  -d '{"email":"you@example.com","password":"ChooseAStrongOne#1","full_name":"You","preferred_language":"en"}' \
  | python3 -c 'import sys,json; print(json.load(sys.stdin)["access_token"])')

curl -s -X POST $API/cards -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d '{
  "card_name":"Everyday Cashback","bank_name":"Example Bank","network":"VISA","card_type":"CREDIT",
  "last_four_digits":"1234","annual_fee":500,
  "rules":[{"category_id":"dining","reward_type":"CASHBACK","reward_rate_percentage":5,"point_monetary_value":1},
           {"category_id":"all","reward_type":"CASHBACK","reward_rate_percentage":1,"point_monetary_value":1}]}'

curl -s -X POST $API/optimization/recommend -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -d '{"amount":1234.56,"category_id":"dining","merchant_name":"Local Cafe"}'
```

</details>

More detail: [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md).

<br />

## Security and privacy

| Area | What CLIQ does |
| :--- | :--- |
| **Authentication** | Email and password; bcrypt with a per-password salt (input truncated to bcrypt's 72-byte limit). Login returns an HS256 JWT signed with `APP_SECRET_KEY`, carrying `sub`, `iat`, `exp` and `iss`, valid for 7 days. |
| **Authorization** | Every protected route resolves the user from the token and rejects inactive accounts. Admin endpoints additionally require the `ADMIN` role and return `403` otherwise. |
| **Data isolation** | User-owned resources are always queried with `user_id = current_user.id`; cross-tenant (IDOR) access is covered by tests. The Supabase migration adds row-level security policies for production PostgreSQL. |
| **Sensitive card data** | CLIQ stores the last four digits only. Full card numbers, CVVs and PINs are not part of the data model, and the redactor strips them from any AI-bound text. |
| **AI data egress** | External AI is **off by default** per user. When enabled, consent is granular (card context and spending context separately), only allow-listed tasks may run, context is minimised to aggregates, PII is redacted, prompts are delimited and checked for injection, output is bounded, and every request is audit-logged without PII. Retired Gemini models are refused rather than silently swapped. |
| **Documents** | Uploads are limited to 10 MB and must start with the `%PDF` signature. Extracted rules are staged as drafts and take effect only after the user verifies them. |
| **Input validation** | Pydantic v2 schemas on every request body; invalid amounts and malformed payloads are rejected with `422`. |
| **Transport and browser** | CORS limited to `ALLOWED_ORIGINS`; `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, HSTS and a Content-Security-Policy on every response. The CSP is relaxed only on `/docs` and `/redoc` so Swagger UI and ReDoc can load from jsDelivr. |
| **Abuse protection** | In-memory per-IP rate limit (default 120 requests per minute). |
| **Offer sourcing** | Public pages are fetched only if `robots.txt` allows it; WAF or bot-protection responses stop ingestion instead of being bypassed. |

> [!WARNING]
> Read these before deploying anywhere other than your own machine:
> - **Development admin.** Startup seeds `admin@cliq.ai` with the password `AdminPass@123` if that account does not exist. This happens in every environment, including the `production` value set in `docker-compose.yml`. Change or remove the seed before exposing the API.
> - **Secret key.** `app/core/config.py` falls back to a built-in `APP_SECRET_KEY` when none is configured. Always set your own long random value.
> - **Tokens in the browser.** The JWT lives in `localStorage`, and `lib/api.ts` will also accept a token passed as a `?token=` query parameter. Both widen the impact of an XSS bug; see [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md).
> - **No token revocation.** JWTs stay valid until they expire (7 days).

Further reading: [SECURITY.md](docs/SECURITY.md) · [THREAT_MODEL.md](docs/THREAT_MODEL.md) · [AI_PRIVACY_ARCHITECTURE.md](docs/AI_PRIVACY_ARCHITECTURE.md) · [AI_DATA_EGRESS_VERIFICATION.md](docs/AI_DATA_EGRESS_VERIFICATION.md).

<br />

## Testing

```bash
# Backend: 75 tests
cd backend && source .venv/bin/activate
pytest -q                      # everything
pytest tests/unit -q           # 40 · engines, offers, ingestion, assistant
pytest tests/security -q       # 34 · auth, IDOR, headers, CORS, privacy gateway, AI egress
pytest tests/api -q            #  1 · end-to-end journey over HTTP

# Frontend
cd frontend
npx tsc --noEmit               # type check
npm run build                  # production build, 21 static routes
```

**Latest verified run (2026-11-29, macOS 26 on Apple M1, Python 3.12.14, Node 25.8):** 74 of 75 backend tests passed; TypeScript reported no errors; the production build generated all 21 routes.

The one failure, `test_html_ingestion_channel_and_waf_boundaries`, makes a live request to `rupay.co.in`, which now answers `robots.txt` with `403 Access Denied`. It is network-dependent rather than a code regression; see [docs/TESTING.md](docs/TESTING.md#network-dependent-tests). The frontend has no unit or end-to-end test suite yet, and no ESLint configuration.

<br />

<img src="docs/branding/banner/band-build.png" alt="04 · Build and run — From clone to a running platform on Apple Silicon." width="100%" />

## Project structure

```text
.
├── backend/
│   ├── app/
│   │   ├── main.py                    # app factory, routers, startup seeding, /health
│   │   ├── api/v1/                    # auth, cards, transactions, optimization, analytics,
│   │   │                              # documents, assistant, offers (+ admin), privacy
│   │   ├── core/                      # settings (pydantic-settings) and async database engine
│   │   ├── models/entities.py         # 18 SQLAlchemy models
│   │   ├── schemas/                   # Pydantic request and response models
│   │   ├── security/                  # JWT, bcrypt, auth dependencies, middleware
│   │   └── services/
│   │       ├── reward_optimization/   # deterministic reward engine
│   │       ├── financial_health/      # subscriptions, fee reviews, health index
│   │       ├── offers/                # source registry, discovery, ingestion, channels/
│   │       ├── document_intelligence/ # PDF parsing for cards and offer circulars
│   │       ├── language_intelligence/ # multilingual assistant
│   │       ├── privacy/               # privacy gateway, redaction, consent
│   │       └── prediction/            # forecasting module (not yet wired to an endpoint)
│   ├── tests/                         # unit/, security/, api/
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── app/                           # 18 App Router pages (see Product experience)
│   ├── components/                    # Navbar, Sidebar, card fan, digital card, flows
│   ├── lib/                           # api.ts (client + types), i18n.tsx, cardCatalogue.ts
│   ├── public/
│   ├── next.config.mjs                # standalone output, /api/v1 proxy
│   ├── tailwind.config.ts
│   └── Dockerfile
├── supabase/
│   ├── migrations/001_initial_schema.sql
│   └── seed.sql
├── docs/                              # architecture, security, AI, offers, testing guides
│   └── branding/                      # README identity: banner/, identity/, screenshots/
├── docker-compose.yml
├── .env.example
└── CONTRIBUTING.md
```

<br />

## Getting started

Verified on an **Apple Silicon (M1) Mac**. Everything runs locally; no database server, Supabase project or AI key is required.

#### Prerequisites

| Tool | Version |
| :--- | :--- |
| Python | **3.12** (3.12.14 verified) |
| [uv](https://docs.astral.sh/uv/) | recommended (`brew install uv`) |
| Node.js and npm | Node 20 or newer |
| Git | any |

> [!TIP]
> **Homebrew Python on macOS.** Some Homebrew `python@3.12` installs fail to import `pyexpat`. pip's bootstrap then fails, and uv reports a "broken Python installation". Check with `python3.12 -c "import pyexpat"`. If it fails, run `uv python install 3.12` and use the uv-managed interpreter as shown below. You don't need to reinstall anything system-wide.

#### 1 · Clone

```bash
git clone https://github.com/Dhruv-vm/AI-Driven-Financial-Insights-and-Credit-Card-Reward-Optimization-Platform.git cliq
cd cliq
```

#### 2 · Backend (terminal 1)

```bash
cd backend
uv venv --python 3.12 .venv && source .venv/bin/activate
uv pip install -r requirements.txt          # or: pip install -r requirements.txt

cp ../.env.example .env                      # gitignored; then edit:
python -c "import secrets; print(secrets.token_urlsafe(48))"   # paste into APP_SECRET_KEY

uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Check it: `curl http://localhost:8000/health` should return `{"status":"HEALTHY", ...}`. Swagger is at <http://localhost:8000/docs>. The SQLite database is created at `backend/data/cliq.db` on first start.

#### 3 · Frontend (terminal 2)

```bash
cd frontend
npm ci
echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1" > .env.local   # gitignored
npm run dev
```

Open <http://localhost:3000>, create an account, then use **Sample Portfolio** on the dashboard to load three example cards and six transactions.

#### Ports already in use?

Don't stop other software; pick free ports and keep three settings in step:

```bash
free_port() { for p in "$@"; do lsof -nP -iTCP:$p -sTCP:LISTEN >/dev/null 2>&1 || { echo $p; return; }; done; }
FE=$(free_port 3000 3001 3002 3003); BE=$(free_port 8000 8001 8002 8080 8081); echo "frontend $FE · backend $BE"
```

1. Start the backend with `--port $BE`.
2. In `backend/.env`, set `ALLOWED_ORIGINS=http://localhost:$FE,http://127.0.0.1:$FE`.
3. In `frontend/.env.local`, set `NEXT_PUBLIC_API_URL=http://localhost:$BE/api/v1`, then run `npx next dev -p $FE`. Also set `CLIQ_BACKEND_ORIGIN=http://127.0.0.1:$BE` if you use the same-origin `/api/v1` proxy.

#### Docker Compose

```bash
docker compose up --build        # frontend :3000 · backend :8000
```

The compose file runs the backend with SQLite on a mounted `backend/data` volume. Compose was not re-verified in the latest audit, and `NEXT_PUBLIC_API_URL` must be available when the frontend image is *built*, because Next.js inlines it into the client bundle. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

<details>
<summary><b>Development accounts</b></summary>
<br />

| Role | How to get one |
| :--- | :--- |
| User | Register at `/register`. |
| Admin | Seeded on first start: `admin@cliq.ai` / `AdminPass@123`. **Local development only**; see [Security and privacy](#security-and-privacy). |

</details>

<br />

## Configuration

The backend reads `backend/.env` (template: [`.env.example`](.env.example)); the frontend reads `frontend/.env.local`. Both files are gitignored.

| Variable | Used by | Required | Default | Purpose |
| :--- | :--- | :---: | :--- | :--- |
| `APP_SECRET_KEY` | backend | **yes** | insecure built-in value | Signs JWTs. Use 32+ random characters. |
| `DATABASE_URL` | backend | no | SQLite at `backend/data/cliq.db` | `sqlite+aiosqlite:///./data/cliq.db` locally; `postgresql+asyncpg://…` for PostgreSQL or Supabase. |
| `ENVIRONMENT` | backend | no | `development` | Reported by `/health`. |
| `LOG_LEVEL` | backend | no | `INFO` | `DEBUG` also echoes SQL. |
| `ALLOWED_ORIGINS` | backend | no | `http://localhost:3000,http://127.0.0.1:3000,http://localhost:3001` | Comma-separated CORS origins: the frontend URL(s). |
| `RATE_LIMIT_PER_MINUTE` | backend | no | `120` | Per-IP request budget. |
| `MAX_UPLOAD_SIZE_BYTES` | backend | no | `10485760` | PDF upload limit. |
| `AI_PROVIDER` | backend | no | `gemini` | `gemini` or `mock`; other values are not routed by the privacy gateway. |
| `GEMINI_API_KEY` | backend | no | empty | Leave empty to run fully local. With a key, Gemini is used only for users who opt in. |
| `GEMINI_MODEL` / `AI_MODEL_NAME` | backend | no | `gemini-2.5-flash` | `GEMINI_MODEL` overrides `AI_MODEL_NAME`. Retired 1.x models are refused. |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET` | backend | no | empty | Reserved for Supabase integration; not read by application code today. |
| `OPENAI_API_KEY`, `ANTHROPIC_API_KEY` | — | no | empty | Present in the template for future providers; not used. |
| `NEXT_PUBLIC_API_URL` | frontend | no | `http://localhost:8000/api/v1` | API base URL the browser calls. Inlined at build time. |
| `CLIQ_BACKEND_ORIGIN` | frontend | no | `http://127.0.0.1:8000` | Target of the `/api/v1` proxy in `next.config.mjs`. |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | frontend | no | empty | Reserved; not read by the frontend today. |

Never commit real keys. `.env`, `.env.local`, `backend/.env` and `frontend/.env.local` are all ignored by Git.

<br />

## Limitations

<details open>
<summary><b>Known gaps, stated plainly</b></summary>
<br />

- **Not connected to banks.** Cards and transactions are entered by hand, from the catalogue, or from verified PDFs. There is no account aggregation.
- **External AI is optional and Gemini-only.** Without a key, or without user consent, answers come from the deterministic engine. It covers common intents (merchants, categories, lounges, fees, portfolio summary) in three languages and falls back to a portfolio summary for open-ended questions.
- **Scanned PDFs.** Document intelligence reads text-based PDFs; image-only scans need OCR, which is not implemented.
- **Offer sources depend on third parties.** Several connectors are blocked by bot protection or disallowed by `robots.txt` by design, so those sources are marked rather than scraped. Live probes and their tests change with the sites.
- **Supabase schema lags the models.** `001_initial_schema.sql` defines 11 of the 18 tables: the offer, offer-source and AI-consent tables are created only by SQLAlchemy. Live row-level security has not been verified.
- **Local schema changes** use ad-hoc `ALTER TABLE` statements at startup instead of a migration tool such as Alembic.
- **Health check is shallow.** `/health` always reports `"database": "CONNECTED"` without querying the database; `/api/v1/categories` is a better liveness probe of the data layer.
- **Placeholder settings actions.** *Export Archive* and *Delete Account* in Settings show a notice but do not call the API yet. The security cards on that page describe production intentions (for example row-level security) that do not apply to local SQLite.
- **UI details.** The admin *Offer Review Desk* link is shown to every signed-in user (the API still returns `403` to non-admins). The assistant page logs a React hydration warning because its welcome timestamp is formatted differently on the server and the client.
- **Scale.** Rate limiting is in-memory per process; tokens cannot be revoked; the frontend has no automated tests.
- **Dependencies.** `next@14.2.4` is flagged by npm as affected by a published security advisory; upgrading within the 14.2 line is recommended. Backend requirements are minimum versions, not a lock file.

More: [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md).

</details>

<br />

## Roadmap

**Shipped**

- [x] Deterministic reward engine with caps, exclusions, accelerators and fee-aware ranking
- [x] Card wallet, comparison, analytics and financial-health views
- [x] Hybrid offer discovery with admin verification, quarantine and audit trail
- [x] Document intelligence with human verification
- [x] Privacy gateway with consent, redaction and minimisation; Gemini integration
- [x] English, Hindi and Kannada interface and assistant

**Next**

- [ ] Patch `next` within the 14.2 line and add a backend lock file
- [ ] Make `/health` run a real database check; stop seeding a fixed admin password outside development
- [ ] Move session tokens to `HttpOnly` cookies and drop the `?token=` query fallback
- [ ] Bring the Supabase migration in line with all 18 models and verify RLS on live PostgreSQL; adopt Alembic
- [ ] Wire Settings export and account deletion to real API endpoints
- [ ] Frontend tests (component and Playwright end-to-end) and an ESLint configuration
- [ ] Mock network access in offer-ingestion tests so the suite is hermetic
- [ ] OCR for scanned PDFs
- [ ] Connect the prediction module to the API, or remove unused ML dependencies

<br />

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first. The ground rules:

1. **Money is deterministic.** Never let a model calculate or decide a financial figure; use `Decimal`.
2. **Scope every query** to the authenticated user.
3. **Keep the three languages in step** for user-facing text.
4. **Ship with tests** and run `pytest`, `npx tsc --noEmit` and `npm run build` before opening a pull request.
5. **Update `docs/`** when you change an API, a model or an architectural boundary.

Branch from the default branch (`first`) using `feat/…`, `fix/…`, `sec/…` or `docs/…`, and write Conventional Commit messages such as `fix(auth): enforce token expiry`.

<br />

## License

This repository does not include a license file yet, so default copyright applies: all rights are reserved by the author, and reuse requires permission. An earlier version of this README showed an MIT badge without a matching `LICENSE` file. If MIT is the intent, add a `LICENSE` file to make it effective.

<br />

## Documentation

| Topic | Documents |
| :--- | :--- |
| **Overview** | [Project overview](docs/PROJECT_OVERVIEW.md) · [Implementation plan](docs/IMPLEMENTATION_PLAN.md) · [Changelog](docs/CHANGELOG.md) · [Known limitations](docs/KNOWN_LIMITATIONS.md) |
| **Architecture** | [System architecture](docs/SYSTEM_ARCHITECTURE.md) · [Data flow](docs/DATA_FLOW.md) · [Database schema](docs/DATABASE_SCHEMA.md) · [Reward optimization](docs/REWARD_OPTIMIZATION.md) · [API reference](docs/API_DOCUMENTATION.md) |
| **AI and privacy** | [AI architecture](docs/AI_ARCHITECTURE.md) · [Privacy architecture](docs/AI_PRIVACY_ARCHITECTURE.md) · [Data classification](docs/AI_DATA_CLASSIFICATION.md) · [Consent and transparency](docs/AI_CONSENT_AND_TRANSPARENCY.md) · [Provider data handling](docs/AI_PROVIDER_DATA_HANDLING.md) · [Data egress verification](docs/AI_DATA_EGRESS_VERIFICATION.md) · [AI security testing](docs/AI_SECURITY_TESTING.md) |
| **Offers** | [Offer intelligence](docs/OFFER_INTELLIGENCE_ARCHITECTURE.md) · [Discovery](docs/OFFER_DISCOVERY_ARCHITECTURE.md) · [Source registry](docs/OFFER_SOURCE_REGISTRY.md) · [Ingestion channels](docs/OFFER_INGESTION_CHANNELS.md) · [Document ingestion](docs/OFFER_DOCUMENT_INGESTION.md) · [Validation](docs/OFFER_VALIDATION.md) · [Review workflow](docs/OFFER_REVIEW_WORKFLOW.md) · [Sync and monitoring](docs/OFFER_SYNC_AND_MONITORING.md) · [Source health](docs/OFFER_SOURCE_HEALTH.md) · [Offer security](docs/OFFER_SECURITY.md) · [Real-world discovery audit](docs/REAL_WORLD_OFFER_DISCOVERY_AUDIT.md) |
| **Security** | [Security](docs/SECURITY.md) · [Threat model](docs/THREAT_MODEL.md) · [Security audit report](docs/SECURITY_AUDIT_REPORT.md) · [Final technical audit](docs/FINAL_TECHNICAL_AUDIT.md) |
| **Build and operate** | [Setup guide](docs/SETUP_GUIDE.md) · [Testing](docs/TESTING.md) · [Test results](docs/TEST_RESULTS.md) · [Deployment](docs/DEPLOYMENT.md) |
| **Brand** | [Branding assets](docs/branding/README.md) |

<br />

<div align="center">
  <img src="docs/branding/identity/cliq-mark.png" alt="CLIQ" width="56" />
  <br />
  <sub><b>CLIQ</b> · Money Made Simple. In Your Language.</sub>
</div>
