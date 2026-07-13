# Deployment

Clamps Ops deploys as one Next.js application on Vercel backed by Supabase PostgreSQL, Supabase Auth, and private Supabase Storage.

## Required Environment

- `DATABASE_URL`
- `DIRECT_DATABASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`
- `NEXT_PUBLIC_SITE_URL`

Optional integrations:

- `SENTRY_DSN`
- Gmail OAuth variables
- Zoho OAuth variables

## Production Checklist

- Use HTTPS.
- Configure Supabase Auth redirect URLs.
- Set secure cookie-compatible production URLs.
- Set `SUPABASE_DB_CA_CERT` in Vercel with the Supabase Root 2021 CA PEM.
- Run controlled migrations before starting the app.
- Run the seed script for default departments, roles, and permissions.
- Configure private Supabase Storage buckets before enabling document uploads or PDFs.
- Verify `/api/health`.
- Run lint, type check, tests, and production build.

See `docs/vercel-deployment-checklist.md` for the Vercel-specific checklist.
