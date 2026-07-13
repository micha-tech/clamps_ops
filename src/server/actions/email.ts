"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { requirePermission } from "@/server/auth/employee-auth";
import { sendPlatformEmail } from "@/server/email/send-email";
import { plainTextToHtml, wrapPlatformEmailHtml } from "@/server/email/templates";

const emailListSchema = z
  .string()
  .trim()
  .transform((value) =>
    value
      .split(/[,\n;]/)
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean),
  )
  .pipe(z.array(z.string().email()).min(1));

const optionalEmailListSchema = z
  .string()
  .trim()
  .transform((value) =>
    value
      .split(/[,\n;]/)
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean),
  )
  .pipe(z.array(z.string().email()))
  .optional();

const sendEmailFormSchema = z.object({
  body: z.string().trim().min(1, "Message is required."),
  cc: optionalEmailListSchema,
  subject: z.string().trim().min(1, "Subject is required."),
  to: emailListSchema,
});

export async function sendEmailFormAction(formData: FormData) {
  const employee = await requirePermission("integrations.manage");
  const parsed = sendEmailFormSchema.safeParse({
    body: formData.get("body"),
    cc: String(formData.get("cc") ?? ""),
    subject: formData.get("subject"),
    to: formData.get("to"),
  });

  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Invalid email form.";
    redirect(`/administration/email?error=${encodeURIComponent(message)}`);
  }

  const bodyHtml = wrapPlatformEmailHtml({
    bodyHtml: plainTextToHtml(parsed.data.body),
    title: parsed.data.subject,
  });

  try {
    await sendPlatformEmail({
      cc: parsed.data.cc,
      html: bodyHtml,
      sentById: employee.id,
      subject: parsed.data.subject,
      text: parsed.data.body,
      to: parsed.data.to,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Email could not be sent.";
    redirect(`/administration/email?error=${encodeURIComponent(message)}`);
  }

  redirect("/administration/email?sent=1");
}
