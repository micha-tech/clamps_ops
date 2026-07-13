import "server-only";

import { randomUUID } from "node:crypto";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  getSafeFilename,
  validateUploadFile,
  type FileValidationInput,
} from "@/lib/files/validation";

export const privateStorageBuckets = [
  "profile-images",
  "project-documents",
  "employee-documents",
  "issued-documents",
  "task-attachments",
  "material-request-attachments",
  "procurement-documents",
  "support-attachments",
  "delivery-proofs",
  "email-attachments",
] as const;

export type PrivateStorageBucket = (typeof privateStorageBuckets)[number];

export function buildStoragePath({
  module,
  recordId,
  documentId = randomUUID(),
  versionId = randomUUID(),
  filename,
}: {
  module: string;
  recordId: string;
  documentId?: string;
  versionId?: string;
  filename: string;
}) {
  return `company/${module}/${recordId}/${documentId}/${versionId}-${getSafeFilename(filename)}`;
}

export async function createSignedUploadUrl({
  bucket,
  module,
  recordId,
  file,
}: {
  bucket: PrivateStorageBucket;
  module: string;
  recordId: string;
  file: FileValidationInput;
}) {
  const validation = validateUploadFile(file);

  if (!validation.ok) {
    throw new Error(validation.reason);
  }

  const path = buildStoragePath({
    module,
    recordId,
    filename: validation.safeFilename,
  });

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUploadUrl(path);

  if (error) {
    throw new Error("Unable to create a signed upload URL.");
  }

  return {
    path,
    token: data.token,
    signedUrl: data.signedUrl,
  };
}

export async function createSignedDownloadUrl({
  bucket,
  path,
  expiresIn = 180,
}: {
  bucket: PrivateStorageBucket;
  path: string;
  expiresIn?: number;
}) {
  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, expiresIn);

  if (error) {
    throw new Error("Unable to create a signed download URL.");
  }

  return data.signedUrl;
}
