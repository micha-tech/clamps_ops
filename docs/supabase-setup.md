# Supabase Setup

Create one production Supabase project for Clamps Ops and use a separate project for development or staging where feasible.

## Project

- Choose a Supabase region reasonably close to Clamps Engineering and the Vercel deployment region.
- Enable Supabase Auth with email and password.
- Disable public sign-up in the first version.
- Configure database backups.
- Use Supavisor pooled connection for application runtime.
- Use the direct PostgreSQL connection only for migrations and controlled scripts.

## Environment Values

Use these values in Vercel and local development:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`
- `DATABASE_URL`
- `DIRECT_DATABASE_URL`
- `SHADOW_DATABASE_URL`

Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` may be exposed to the browser.

## Auth Redirects

Production Site URL example:

```text
https://ops.clampsengineering.com
```

Allowed redirect URLs:

```text
http://localhost:3000/**
https://ops.clampsengineering.com/**
https://*-YOUR-VERCEL-ACCOUNT.vercel.app/**
```

## Storage Buckets

Create these private buckets:

- `profile-images`
- `project-documents`
- `employee-documents`
- `issued-documents`
- `task-attachments`
- `material-request-attachments`
- `procurement-documents`
- `support-attachments`
- `delivery-proofs`
- `email-attachments`

Do not make sensitive business files public.
