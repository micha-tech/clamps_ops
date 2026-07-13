# Vercel Deployment Checklist

Use this checklist before pushing Clamps Ops to Vercel.

## 1. Rotate Secrets

Rotate the Supabase secret key and database password before real production use because development credentials were shared during setup.

Update:

- Supabase project credentials
- `.env.local`
- Vercel environment variables
- Any local `.env` used for Prisma commands

## 2. Configure Vercel Variables

Set these in Vercel for Preview and Production:

```text
NEXT_PUBLIC_APP_NAME
NEXT_PUBLIC_SITE_URL
APP_ENV
APP_TIMEZONE
APP_LOCALE
APP_CURRENCY
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
SUPABASE_SECRET_KEY
DATABASE_URL
DIRECT_DATABASE_URL
SUPABASE_DB_CA_CERT
APP_ENCRYPTION_KEY
PDF_SIGNING_SECRET
CRON_SECRET
```

Optional:

```text
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
GOOGLE_REDIRECT_URI
ZOHO_CLIENT_ID
ZOHO_CLIENT_SECRET
ZOHO_REDIRECT_URI
ZOHO_ACCOUNTS_URL
SENTRY_DSN
```

Do not set `SUPABASE_DB_CA_CERT_PATH` on Vercel. Use `SUPABASE_DB_CA_CERT`.

## 3. Add Supabase CA Certificate

Open `prod-ca-2021.crt` and paste the full PEM certificate into `SUPABASE_DB_CA_CERT`.

Vercel supports multiline environment variables. If using escaped newlines, store it like:

```text
-----BEGIN CERTIFICATE-----\n...\n-----END CERTIFICATE-----
```

The application normalizes escaped `\n` values at runtime.

## 4. Supabase URLs

Use:

- `DATABASE_URL`: Supabase transaction pooler, port `6543`, with `pgbouncer=true&connection_limit=1`.
- `DIRECT_DATABASE_URL`: Supabase session pooler or direct connection for migrations.

Do not use the direct database connection as the Vercel runtime URL.

## 5. Supabase Auth Redirects

In Supabase Dashboard, configure:

```text
http://localhost:3000/**
https://ops.clampsengineering.com/**
https://*-YOUR-VERCEL-ACCOUNT.vercel.app/**
```

Set production Site URL to the final Clamps Ops domain.

## 6. Deploy Safely

Before promoting production:

```bash
npm run db:status
npm run lint
npm run typecheck
npm run test
npm run build
npm run admin:check
```

Apply migrations with:

```bash
npm run db:migrate:deploy
```

Do not run `prisma migrate dev` or `prisma db push` against production.

## 7. Create First Administrator

From a trusted environment with production variables:

```bash
ADMIN_FIRST_NAME="First" ADMIN_LAST_NAME="Last" ADMIN_EMAIL="admin@example.com" npm run admin:create
```

The command prints a temporary password once. The administrator must change it immediately.

## Current Production Gap

The infrastructure can be deployed, but the business modules are not complete enough for live company operations yet. Use Vercel Preview for testing until authentication, provisioning, Storage policies, and core workflows are completed end to end.
