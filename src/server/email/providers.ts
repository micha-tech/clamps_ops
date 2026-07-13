import "server-only";

import nodemailer from "nodemailer";
import { formatSender, type EmailProviderConfig } from "@/server/email/config";

export type EmailAttachmentInput = {
  filename: string;
  content?: Buffer | string;
  contentType?: string;
  path?: string;
};

export type ProviderSendInput = {
  to: string[];
  cc?: string[];
  subject: string;
  text?: string;
  html?: string;
  attachments?: EmailAttachmentInput[];
};

export type ProviderSendResult = {
  providerMessageId?: string;
};

export async function sendWithConfiguredProvider(
  config: EmailProviderConfig,
  input: ProviderSendInput,
): Promise<ProviderSendResult> {
  if (config.provider === "smtp") {
    return sendWithSmtp(config, input);
  }

  if (config.provider === "resend") {
    return sendWithResend(config, input);
  }

  if (config.provider === "sendgrid") {
    return sendWithSendGrid(config, input);
  }

  throw new Error("Email provider is disabled.");
}

async function sendWithSmtp(
  config: EmailProviderConfig,
  input: ProviderSendInput,
): Promise<ProviderSendResult> {
  const transporter = nodemailer.createTransport({
    auth: config.smtp.user
      ? {
          pass: config.smtp.password,
          user: config.smtp.user,
        }
      : undefined,
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
  });

  const result = await transporter.sendMail({
    attachments: input.attachments,
    cc: input.cc,
    from: formatSender(config),
    html: input.html,
    replyTo: config.replyTo,
    subject: input.subject,
    text: input.text,
    to: input.to,
  });

  return { providerMessageId: result.messageId };
}

async function sendWithResend(
  config: EmailProviderConfig,
  input: ProviderSendInput,
): Promise<ProviderSendResult> {
  const response = await fetch("https://api.resend.com/emails", {
    body: JSON.stringify({
      cc: input.cc?.length ? input.cc : undefined,
      from: formatSender(config),
      html: input.html,
      reply_to: config.replyTo,
      subject: input.subject,
      text: input.text,
      to: input.to,
    }),
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  const responseBody = (await response.json().catch(() => null)) as
    | { id?: string; message?: string; error?: string }
    | null;

  if (!response.ok) {
    throw new Error(
      responseBody?.message || responseBody?.error || "Resend rejected the email.",
    );
  }

  return { providerMessageId: responseBody?.id };
}

async function sendWithSendGrid(
  config: EmailProviderConfig,
  input: ProviderSendInput,
): Promise<ProviderSendResult> {
  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    body: JSON.stringify({
      content: [
        input.html
          ? { type: "text/html", value: input.html }
          : { type: "text/plain", value: input.text ?? "" },
      ],
      from: {
        email: config.fromEmail,
        name: config.fromName,
      },
      personalizations: [
        {
          cc: input.cc?.map((email) => ({ email })),
          to: input.to.map((email) => ({ email })),
        },
      ],
      reply_to: config.replyTo ? { email: config.replyTo } : undefined,
      subject: input.subject,
    }),
    headers: {
      Authorization: `Bearer ${config.sendgridApiKey}`,
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(body || "SendGrid rejected the email.");
  }

  return {
    providerMessageId: response.headers.get("x-message-id") ?? undefined,
  };
}
