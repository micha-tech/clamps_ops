ALTER TABLE "EmailMessageRecord"
ADD COLUMN "provider" TEXT NOT NULL DEFAULT 'platform',
ADD COLUMN "bodyText" TEXT,
ADD COLUMN "bodyHtml" TEXT,
ADD COLUMN "errorMessage" TEXT,
ADD COLUMN "sentById" TEXT,
ADD COLUMN "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

CREATE INDEX "EmailMessageRecord_status_createdAt_idx"
ON "EmailMessageRecord"("status", "createdAt");

CREATE INDEX "EmailMessageRecord_relatedRecordType_relatedRecordId_idx"
ON "EmailMessageRecord"("relatedRecordType", "relatedRecordId");
