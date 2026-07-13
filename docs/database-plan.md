# Database Plan

Clamps Ops uses Supabase PostgreSQL through Prisma ORM.

## Phase 1 Foundation

Created models for:

- `Employee`
- `Department`
- `JobTitle`
- `Role`
- `Permission`
- `UserRole`
- `RolePermission`
- `LoginAttempt`
- `Notification`
- `Announcement`
- `AuditLog`
- `SystemSetting`
- `NumberSequence`

## Migration Approach

- Keep migrations small and phase-aligned.
- Add customer, CRM, quotation, project, procurement, inventory, finance, document, logistics, support, and email models in their implementation phases.
- Use restrictive deletes for financial and issued-document records.
- Use soft deletion where records must remain historically visible.
- Use transactions for numbering, approvals, issuance, inventory movement, payment posting, and receipt generation.
- Runtime uses the pooled Supabase connection in `DATABASE_URL`.
- Migrations use the direct Supabase connection in `DIRECT_DATABASE_URL`.

## Indexing Priorities

- Authentication lookup by email and session token.
- Employee lookup by employee number, work email, department, and status.
- Audit logs by module, record type, employee, and timestamp.
- Notifications by employee and unread state.
- Later phases will add indexes for customer names, document numbers, business references, invoice status, due dates, project membership, and stock item codes.
