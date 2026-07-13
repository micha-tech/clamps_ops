# Gmail Integration

Phase 13 will integrate Gmail using the official Gmail API and OAuth.

Rules:

- Request minimum required scopes.
- Store OAuth tokens encrypted at rest.
- Send emails server-side only.
- Attach the exact issued PDF for quotations, invoices, receipts, purchase orders, and other documents.
- Record subject, sender, recipients, provider message ID, related record, and delivery status.
- Allow safe retry for failed sends.
