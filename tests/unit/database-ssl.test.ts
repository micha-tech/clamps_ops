import { describe, expect, it } from "vitest";
import {
  getDatabaseSslConfig,
  normalizeCertificate,
} from "@/server/database/ssl";

describe("database SSL config", () => {
  it("normalizes escaped certificate newlines for Vercel env vars", () => {
    expect(normalizeCertificate("-----BEGIN-----\\nabc\\n-----END-----")).toBe(
      "-----BEGIN-----\nabc\n-----END-----",
    );
  });

  it("uses certificate values before local paths", () => {
    expect(
      getDatabaseSslConfig({
        SUPABASE_DB_CA_CERT: "cert-value",
        SUPABASE_DB_CA_CERT_PATH: "missing-file.crt",
      }).ca,
    ).toBe("cert-value");
  });

  it("fails closed in production without a certificate", () => {
    expect(() => getDatabaseSslConfig({ APP_ENV: "production" })).toThrow(
      "SUPABASE_DB_CA_CERT is required",
    );
  });
});
