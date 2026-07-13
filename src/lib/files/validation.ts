const blockedExtensions = new Set([
  "exe",
  "dll",
  "bat",
  "cmd",
  "com",
  "msi",
  "ps1",
  "sh",
  "jar",
  "scr",
  "html",
  "htm",
  "js",
  "mjs",
  "php",
]);

const allowedExtensions = new Set([
  "pdf",
  "png",
  "jpg",
  "jpeg",
  "webp",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "csv",
  "txt",
]);

export const fileSizeLimits = {
  profileImage: 5 * 1024 * 1024,
  generalAttachment: 15 * 1024 * 1024,
  engineeringDocument: 30 * 1024 * 1024,
  issuedPdf: 15 * 1024 * 1024,
};

export type FileValidationInput = {
  filename: string;
  mimeType: string;
  size: number;
  maxSize?: number;
};

export function getSafeFilename(filename: string) {
  const baseName = filename.split(/[\\/]/).pop() || "file";
  return baseName
    .normalize("NFKD")
    .replace(/[^\w.\- ]+/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .toLowerCase()
    .slice(0, 120);
}

export function getFileExtension(filename: string) {
  const safeFilename = getSafeFilename(filename);
  const extension = safeFilename.split(".").pop();
  return extension && extension !== safeFilename ? extension : "";
}

export function validateUploadFile({
  filename,
  size,
  maxSize = fileSizeLimits.generalAttachment,
}: FileValidationInput) {
  const extension = getFileExtension(filename);

  if (!extension || blockedExtensions.has(extension)) {
    return {
      ok: false,
      reason: "This file type is not allowed.",
    } as const;
  }

  if (!allowedExtensions.has(extension)) {
    return {
      ok: false,
      reason: "This file type is not supported by Clamps Ops.",
    } as const;
  }

  if (size > maxSize) {
    return {
      ok: false,
      reason: "This file is larger than the allowed limit.",
    } as const;
  }

  return {
    ok: true,
    safeFilename: getSafeFilename(filename),
    extension,
  } as const;
}
