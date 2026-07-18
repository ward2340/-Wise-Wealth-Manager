# Threat Model

## Project Overview

A Node.js/Express financial management API ("وعي - المنصة المالية الذكية" / "Wai Finance") with a React frontend and PostgreSQL database. It provides financial tracking (transactions, goals, budgets, analytics) and an AI financial advisor chat. Deployed as an autoscale public deployment on Replit at https://wise-wealth-manager.replit.app. Stack: Node.js 24, Express 5, Drizzle ORM, Zod validation, TypeScript 5.9, pnpm workspaces.

## Assets

- **Financial transactions** — income and expense records with amounts, categories, dates, and notes. Exposure allows full view of a user's financial life.
- **Goals** — savings goals with target amounts and progress. Sensitive financial planning data.
- **Budgets** — spending limits per category. Sensitive financial configuration.
- **Database connection** — `DATABASE_URL` env var; compromise gives full DB access.
- **AI chat context** — user messages sent to the AI endpoint may reveal financial situations.

## Trust Boundaries

- **Internet → API** — the API is publicly deployed with no authentication; every internet user can reach all endpoints as an implicit privileged actor. This boundary is currently unguarded.
- **API → PostgreSQL** — the API connects with a single database credential via `DATABASE_URL`; all routes share the same privilege level.
- **Browser → API (CORS)** — CORS is open (`*`), allowing any origin to issue cross-origin requests.

## Scan Anchors

- **Production entry point:** `artifacts/api-server/src/app.ts` and `artifacts/api-server/src/routes/`
- **Highest-risk areas:** all route files (no auth middleware anywhere); `app.ts` CORS config
- **Public surface:** every `/api/*` endpoint is unauthenticated and public
- **Dev-only areas:** `artifacts/mockup-sandbox/` — design mockups, not production-reachable

## Threat Categories

### Spoofing

There is no authentication mechanism. Any caller is implicitly trusted. All endpoints that read or mutate financial data must require a valid session/token before this API is used in production.

### Tampering

Unauthenticated callers can create, update, or delete any transaction, goal, or budget record. Input validation via Zod prevents schema violations but does not prevent malicious actors from corrupting all stored data.

### Information Disclosure

All financial data (transactions, goals, budget limits, analytics, net-worth history) is readable by anyone without credentials. CORS is fully open, enabling cross-site reads from any web page. Error responses are generic ("Internal server error"), which is good.

### Denial of Service

No rate limiting exists on any endpoint, including the AI chat route and all write endpoints. Attackers can flood the database or the AI handler without restriction.

### Elevation of Privilege

There are no user roles or multi-tenancy controls. The data model does not have a user/owner column, so there is no per-user scoping — the entire database is shared and unprotected.
