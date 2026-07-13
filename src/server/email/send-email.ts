import "server-only";

import { prisma } from "@/server/database/prisma";
import {
  formatSender,
  getEmailConfigurationStatus,
  getEmailProviderConfig,
} from "@/server/email/config";
import {
  sendWithConfiguredProvider,
  type EmailAttachmentInput,
} from "@/server/email/providers";

export type SendPlatformEmailInput = {
  to: string[];
  cc?: string[];
  subject: string;
  text?: string;
  html?: string;
  attachments?: EmailAttachmentInput[];
  relatedRecordType?: string;
  relatedRecordId?: string;
  sentById?: string;
};

export async function sendPlatformEmail(input: SendPlatformEmailInput) {
  const config = getEmailProviderConfig();
  const status = getEmailConfigurationStatus(config);
  const sender = config.fromEmail ? formatSender(config) : "Not configured";

  const connection = config.fromEmail
    ? await prisma.emailConnection.upsert({
        create: {
          emailAddress: config.fromEmail,
          provider: config.provider,
          status: status.configured ? "Connected" : "Configuration Required",
        },
        update: {
          status: status.configured ? "Connected" : "Configuration Required",
        },
        where: {
          provider_emailAddress: {
            emailAddress: config.fromEmail,
            provider: config.provider,
          },
        },
      })
    : null;

  const message = await prisma.emailMessageRecord.create({
    data: {
      bodyHtml: input.html,
      bodyText: input.text,
      cc: input.cc ?? undefined,
      emailConnectionId: connection?.id,
      provider: config.provider,
      recipients: input.to,
      relatedRecordId: input.relatedRecordId,
      relatedRecordType: input.relatedRecordType,
      sender,
      sentById: input.sentById,
      status: "Pending",
      subject: input.subject,
      attachments: input.attachments?.length
        ? {
            create: input.attachments.map((attachment) => ({
              filename: attachment.filename,
              storagePath: attachment.path,
            })),
          }
        : undefined,
    },
  });

  if (!status.configured) {
    const errorMessage = `Email is not configured. Missing: ${status.missing.join(", ")}`;
    await prisma.emailMessageRecord.update({
      data: {
        errorMessage,
        status: "Failed",
      },
      where: { id: message.id },
    });
    throw new Error(errorMessage);
  }

  try {
    const result = await sendWithConfiguredProvider(config, {
      attachments: input.attachments,
      cc: input.cc,
      html: input.html,
      subject: input.subject,
      text: input.text,
      to: input.to,
    });

    return prisma.emailMessageRecord.update({
      data: {
        providerMessageId: result.providerMessageId,
        sentAt: new Date(),
        status: "Sent",
      },
      where: { id: message.id },
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Email delivery failed.";

    await prisma.emailMessageRecord.update({
      data: {
        errorMessage,
        status: "Failed",
      },
      where: { id: message.id },
    });

    throw error;
  }
}
