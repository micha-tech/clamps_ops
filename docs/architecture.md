# Architecture

Clamps Ops is a modular monolith built with Next.js App Router, React, TypeScript, Prisma, Supabase PostgreSQL, Supabase Auth, and Supabase Storage.

## Shape

- `src/app`: routes, layouts, route handlers, and server entry points.
- `src/components`: reusable UI, layout, navigation, forms, tables, feedback, and shared components.
- `src/modules`: domain modules such as authentication, employees, CRM, quotations, projects, inventory, finance, documents, and reporting.
- `src/server`: server-only auth, database, permissions, actions, queries, services, and integrations.
- `src/lib`: validation, errors, logging, money, dates, numbering, files, email, PDF, and security helpers.
- `prisma`: schema, migrations, and seed data.
- `tests`: unit, integration, and end-to-end tests.

## Foundation Decisions

- One Next.js application on Vercel and one Supabase PostgreSQL database.
- Supabase Auth proves identity; Clamps Ops PostgreSQL records determine access and authority.
- Supabase Storage stores private files and issued documents.
- Server-side permissions are required for every protected query and mutation.
- Employee records and login accounts are separate entities.
- Financial and issued-document operations must use database transactions.
- Generated documents must store immutable issued snapshots.
- Persistent notifications are separate from immediate Sonner toasts.
