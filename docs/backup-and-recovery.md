# Backup and Recovery

## Supabase Database

- Enable Supabase database backups.
- Verify backup completion on a regular schedule.
- Test restoring into a staging Supabase project.
- Export essential business tables before major migrations.

## Supabase Storage

- Keep Storage metadata in PostgreSQL.
- Periodically compare Storage objects against document metadata.
- Investigate missing objects immediately.
- Do not overwrite issued documents; restore deleted issued PDFs from Storage backups where available.

## Recovery Procedure

1. Freeze writes if active corruption or accidental deletion is suspected.
2. Restore database backup into staging.
3. Restore or verify Storage objects.
4. Run integrity checks for document metadata and issued PDFs.
5. Promote the restored database only after validation.

## Secret Rotation

- Rotate `SUPABASE_SECRET_KEY` after suspected exposure.
- Rotate database passwords and update Vercel environment variables.
- Redeploy after secret rotation.
- Invalidate affected employee sessions where necessary.
