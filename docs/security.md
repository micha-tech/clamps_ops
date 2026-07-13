# Security

Clamps Ops is employee-only. There is no public registration and no customer or supplier account surface.

## Baseline Controls

- Use secure HTTP-only sessions for authenticated employees.
- Hash passwords with Argon2id or an equivalent secure password hasher during Phase 2.
- Enforce account states: invited, active, suspended, locked, deactivated, and password reset required.
- Validate all inputs with Zod at server boundaries.
- Enforce permissions on server actions, route handlers, file downloads, reports, and mutations.
- Use generic authentication errors.
- Store OAuth tokens encrypted at rest.
- Never expose credentials, password hashes, tokens, stack traces, or environment variables.

## Authorization Rule

Every protected operation must verify:

1. The employee is authenticated.
2. The account is active.
3. The employee has permission.
4. The employee may access the record.
5. The record is in a valid status.
6. Submitted data is valid.
