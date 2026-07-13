import { describe, expect, it } from "vitest";
import { getSafeFilename, validateUploadFile } from "@/lib/files/validation";

describe("file validation", () => {
  it("sanitizes filenames for storage paths", () => {
    expect(getSafeFilename(" Site Report #1 FINAL.pdf ")).toBe(
      "site-report-1-final.pdf",
    );
  });

  it("blocks executable extensions", () => {
    expect(
      validateUploadFile({
        filename: "invoice.exe",
        mimeType: "application/octet-stream",
        size: 100,
      }).ok,
    ).toBe(false);
  });

  it("rejects oversized files", () => {
    const result = validateUploadFile({
      filename: "drawing.pdf",
      mimeType: "application/pdf",
      size: 16,
      maxSize: 15,
    });

    expect(result).toEqual({
      ok: false,
      reason: "This file is larger than the allowed limit.",
    });
  });
});
