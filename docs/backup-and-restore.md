# Backup and Restore

## Backup

- Take scheduled PostgreSQL backups with `pg_dump`.
- Store backups in encrypted storage.
- Back up S3-compatible object storage containing issued PDFs and uploaded documents.
- Keep backup retention aligned with company policy.

Example:

```bash
pg_dump "$DATABASE_URL" > clamps_ops_backup.sql
```

## Restore

1. Stop application writes.
2. Restore PostgreSQL into a clean database.
3. Restore object storage files.
4. Run application health checks.
5. Validate login, documents, and financial reports.

Example:

```bash
psql "$DATABASE_URL" < clamps_ops_backup.sql
```
