import { existsSync, readFileSync } from "node:fs";

export function normalizeCertificate(certificate: string) {
  return certificate.includes("\\n")
    ? certificate.replace(/\\n/g, "\n")
    : certificate;
}

export function getDatabaseSslConfig(
  env: Partial<NodeJS.ProcessEnv> = process.env,
) {
  const certificateValue = env.SUPABASE_DB_CA_CERT;
  const certificatePath = env.SUPABASE_DB_CA_CERT_PATH;

  if (certificateValue) {
    return {
      ca: normalizeCertificate(certificateValue),
      rejectUnauthorized: true,
    };
  }

  if (certificatePath && existsSync(certificatePath)) {
    return {
      ca: readFileSync(certificatePath, "utf8"),
      rejectUnauthorized: true,
    };
  }

  if (env.APP_ENV === "production") {
    throw new Error(
      "SUPABASE_DB_CA_CERT is required for production database TLS verification.",
    );
  }

  return {
    rejectUnauthorized: false,
  };
}
