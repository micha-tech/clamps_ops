# Database Security

Clamps Ops uses Supabase PostgreSQL through server-side Prisma for business data.

## Model

- Browser code uses Supabase only for authentication and authorised Storage upload flows.
- Sensitive business tables are queried through server-side Prisma.
- The application runtime should use a dedicated PostgreSQL role, not the owner `postgres` role.
- Runtime uses the pooled `DATABASE_URL`.
- Migrations use `DIRECT_DATABASE_URL`.

## Supabase Data API

Application business tables should not be openly queryable through the browser.

Preferred setup:

- Keep business tables out of unauthorised Data API exposure where possible.
- Enable RLS default-deny policies for exposed schemas.
- Add least-privilege policies only when browser access is intentionally required.
- Never allow a policy equivalent to authenticated users reading all business records.

## Storage

Storage buckets are private. Downloads are issued as short-lived signed URLs after Clamps Ops verifies employee identity, status, role permissions, and record access.
