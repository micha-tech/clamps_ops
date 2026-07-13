import { z } from "zod";

const appEnvSchema = z.enum(["development", "preview", "production", "test"]);
const emailProviderSchema = z.enum(["disabled", "smtp", "resend", "sendgrid"]);

const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().default("Clamps Ops"),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional().or(z.literal("")),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().optional().or(z.literal("")),
});

const serverEnvSchema = publicEnvSchema.extend({
  APP_ENV: appEnvSchema.default("development"),
  APP_TIMEZONE: z.string().default("Africa/Lagos"),
  APP_LOCALE: z.string().default("en-NG"),
  APP_CURRENCY: z.string().default("NGN"),
  SUPABASE_SECRET_KEY: z.string().optional().or(z.literal("")),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().or(z.literal("")),
  DATABASE_URL: z.string().optional().or(z.literal("")),
  DIRECT_DATABASE_URL: z.string().optional().or(z.literal("")),
  SHADOW_DATABASE_URL: z.string().optional().or(z.literal("")),
  SUPABASE_DB_CA_CERT: z.string().optional().or(z.literal("")),
  SUPABASE_DB_CA_CERT_PATH: z.string().optional().or(z.literal("")),
  APP_ENCRYPTION_KEY: z.string().optional().or(z.literal("")),
  CRON_SECRET: z.string().optional().or(z.literal("")),
  PDF_SIGNING_SECRET: z.string().optional().or(z.literal("")),
  EMAIL_PROVIDER: emailProviderSchema.default("disabled"),
  EMAIL_FROM_EMAIL: z.string().email().optional().or(z.literal("")),
  EMAIL_FROM_NAME: z.string().optional().or(z.literal("")),
  EMAIL_REPLY_TO: z.string().email().optional().or(z.literal("")),
  SMTP_HOST: z.string().optional().or(z.literal("")),
  SMTP_PORT: z.coerce.number().int().positive().optional(),
  SMTP_SECURE: z.coerce.boolean().optional(),
  SMTP_USER: z.string().optional().or(z.literal("")),
  SMTP_PASSWORD: z.string().optional().or(z.literal("")),
  RESEND_API_KEY: z.string().optional().or(z.literal("")),
  SENDGRID_API_KEY: z.string().optional().or(z.literal("")),
  GOOGLE_CLIENT_ID: z.string().optional().or(z.literal("")),
  GOOGLE_CLIENT_SECRET: z.string().optional().or(z.literal("")),
  GOOGLE_REDIRECT_URI: z.string().url().optional().or(z.literal("")),
  ZOHO_CLIENT_ID: z.string().optional().or(z.literal("")),
  ZOHO_CLIENT_SECRET: z.string().optional().or(z.literal("")),
  ZOHO_REDIRECT_URI: z.string().url().optional().or(z.literal("")),
  ZOHO_ACCOUNTS_URL: z.string().url().optional().or(z.literal("")),
  SENTRY_DSN: z.string().optional().or(z.literal("")),
  VERCEL_URL: z.string().optional(),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

const deployedRequiredKeys = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "SUPABASE_SECRET_KEY",
  "DATABASE_URL",
  "DIRECT_DATABASE_URL",
  "SUPABASE_DB_CA_CERT",
  "APP_ENCRYPTION_KEY",
  "PDF_SIGNING_SECRET",
] as const;

export function validatePublicEnv(env = process.env): PublicEnv {
  return publicEnvSchema.parse(env);
}

export function validateServerEnv(env = process.env): ServerEnv {
  const parsed = serverEnvSchema.parse(env);

  if (parsed.APP_ENV === "production" || parsed.APP_ENV === "preview") {
    const missing = deployedRequiredKeys.filter((key) => !parsed[key]);
    if (missing.length > 0) {
      throw new Error(
        `Missing ${parsed.APP_ENV} environment variables: ${missing.join(", ")}`,
      );
    }
  }

  return parsed;
}

export function getServerEnv(): ServerEnv {
  return validateServerEnv();
}

export function getSiteUrl(env = process.env) {
  const configured = env.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    return configured;
  }

  if (env.VERCEL_URL) {
    return `https://${env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}

export function getSupabasePublicConfig(env = process.env) {
  const parsed = validatePublicEnv(env);

  if (
    !parsed.NEXT_PUBLIC_SUPABASE_URL ||
    !parsed.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ) {
    throw new Error("Supabase public configuration is missing.");
  }

  return {
    url: parsed.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey: parsed.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  };
}

export function getSupabaseSecretKey(env = process.env) {
  const parsed = validateServerEnv(env);
  const key = parsed.SUPABASE_SECRET_KEY || parsed.SUPABASE_SERVICE_ROLE_KEY;

  if (!key) {
    throw new Error("Supabase server secret key is missing.");
  }

  return key;
}
