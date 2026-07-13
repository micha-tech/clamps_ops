# Production Admin Setup

Do not seed production with a known administrator password.

Use the trusted server command:

```bash
npm run admin:create
```

The command:

- Prompts for administrator name and work email.
- Creates the Supabase Auth user with a generated temporary password.
- Creates the internal `Employee` record.
- Assigns the `System Administrator` role.
- Marks the employee as requiring a password change.
- Writes an audit event.
- Deletes the Auth user if the database transaction fails.

Run this only from a trusted environment with production Supabase and database variables configured.

The temporary password is printed once. Require the administrator to change it immediately.
