# Zoho Integration

Phase 13 will integrate Zoho email using official Zoho APIs and OAuth where available.

Rules:

- Keep credentials and tokens server-side.
- Store tokens encrypted at rest.
- Support secure sending of quotations, invoices, receipts, purchase orders, reminders, project updates, and support acknowledgements.
- Record message metadata and delivery status.
- Provide a disconnect function for configured accounts.
