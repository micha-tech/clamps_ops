# Clamps Ops

Internal Business Operations Platform for Clamps Engineering Solutions Ltd.

Clamps Ops is a private employee-only web application for sales visibility, project execution, procurement, inventory, finance, documents, notifications, and audit-controlled administration.

## Infrastructure

- Next.js App Router on Vercel.
- Supabase Auth for employee authentication.
- Supabase PostgreSQL as the only production database.
- Prisma ORM for server-side business data access.
- Supabase Storage for private files and issued documents.
- Supabase SSR for secure cookie-based sessions.

## Current Phase

This repository has the foundation/design system plus Supabase/Vercel infrastructure scaffolding.

Implemented:

- Plus Jakarta Sans, Clamps Ops branding, responsive app shell, login, dashboard, notification panel, and Sonner toaster.
- Supabase browser, server, admin, and proxy clients.
- Supabase-backed login form and route-protection proxy.
- Prisma 6 schema mapped to Supabase Auth via `Employee.authUserId`.
- Pooled runtime connection through `DATABASE_URL` and direct migration connection through `DIRECT_DATABASE_URL`.
- Private Supabase Storage bucket definitions, signed upload/download helpers, path generation, and file validation.
- Environment validation, Prisma singleton, structured logger, and baseline unit tests.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run db:generate
npm run db:migrate:dev
npm run db:seed
npm run dev
```

Use Supabase development credentials in `.env.local`. Prisma CLI commands read `.env`, so either create `.env` for local database work or export the database variables in your shell.

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Vercel-oriented build:

```bash
npm run build:vercel
```

Vercel deployment checklist:

- `docs/vercel-deployment-checklist.md`

## Database

Runtime queries use the Supabase pooled connection:

```text
DATABASE_URL
```

Migrations and controlled administrative scripts use the direct connection:

```text
DIRECT_DATABASE_URL
```

Production migrations must use:

```bash
npm run db:migrate:deploy
```

Do not use `prisma migrate dev` or `prisma db push` for production schema changes.

## Product Name

Use the exact product name `Clamps Ops` throughout the application, documentation, generated PDFs, emails, settings, and deployment configuration.
