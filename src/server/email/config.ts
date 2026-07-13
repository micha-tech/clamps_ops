import "server-only";

import { getServerEnv } from "@/lib/env";

export type EmailProvider = "disabled" | "smtp" | "resend" | "sendgrid";

export type EmailProviderConfig = {
  provider: EmailProvider;
  fromEmail: string;
  fromName: string;
  replyTo?: string;
  smtp: {
    host?: string;
    port: number;
    secure: boolean;
    user?: string;
    password?: string;
  };
  resendApiKey?: string;
  sendgridApiKey?: string;
};

export function getEmailProviderConfig(): EmailProviderConfig {
  const env = getServerEnv();

  return {
    fromEmail: env.EMAIL_FROM_EMAIL || env.SMTP_USER || "",
    fromName: env.EMAIL_FROM_NAME || "Clamps Ops",
    provider: env.EMAIL_PROVIDER,
    replyTo: env.EMAIL_REPLY_TO || undefined,
    resendApiKey: env.RESEND_API_KEY || undefined,
    sendgridApiKey: env.SENDGRID_API_KEY || undefined,
    smtp: {
      host: env.SMTP_HOST || undefined,
      password: env.SMTP_PASSWORD || undefined,
      port: env.SMTP_PORT ?? 587,
      secure: env.SMTP_SECURE ?? false,
      user: env.SMTP_USER || undefined,
    },
  };
}

export function getEmailConfigurationStatus(config = getEmailProviderConfig()) {
  const missing: string[] = [];

  if (config.provider === "disabled") {
    return {
      configured: false,
      missing: ["EMAIL_PROVIDER"],
      provider: config.provider,
    };
  }

  if (!config.fromEmail) {
    missing.push("EMAIL_FROM_EMAIL");
  }

  if (config.provider === "smtp") {
    if (!config.smtp.host) {
      missing.push("SMTP_HOST");
    }

    if (!config.smtp.user) {
      missing.push("SMTP_USER");
    }

    if (!config.smtp.password) {
      missing.push("SMTP_PASSWORD");
    }
  }

  if (config.provider === "resend" && !config.resendApiKey) {
    missing.push("RESEND_API_KEY");
  }

  if (config.provider === "sendgrid" && !config.sendgridApiKey) {
    missing.push("SENDGRID_API_KEY");
  }

  return {
    configured: missing.length === 0,
    missing,
    provider: config.provider,
  };
}

export function formatSender(config: Pick<EmailProviderConfig, "fromEmail" | "fromName">) {
  if (!config.fromName) {
    return config.fromEmail;
  }

  return `${config.fromName} <${config.fromEmail}>`;
}
