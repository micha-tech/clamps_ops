import { AlertCircle, CheckCircle2, Mail, Send, ServerCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sendEmailFormAction } from "@/server/actions/email";
import { requirePermission } from "@/server/auth/employee-auth";
import { prisma } from "@/server/database/prisma";
import {
  getEmailConfigurationStatus,
  getEmailProviderConfig,
} from "@/server/email/config";

export const dynamic = "force-dynamic";

type EmailPageProps = {
  searchParams?: Promise<{
    error?: string;
    sent?: string;
  }>;
};

const providerLabels = {
  disabled: "Not selected",
  resend: "Resend",
  sendgrid: "SendGrid",
  smtp: "Gmail / Workspace SMTP",
};

function formatDate(value: Date | null) {
  if (!value) {
    return "Not sent";
  }

  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(value);
}

export default async function EmailCenterPage({ searchParams }: EmailPageProps) {
  await requirePermission("integrations.manage");

  const params = await searchParams;
  const config = getEmailProviderConfig();
  const status = getEmailConfigurationStatus(config);
  const recentMessages = await prisma.emailMessageRecord.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      createdAt: true,
      errorMessage: true,
      id: true,
      provider: true,
      recipients: true,
      sentAt: true,
      status: true,
      subject: true,
    },
    take: 8,
  });

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-card p-6 shadow-sm shadow-slate-200/60">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <span>Clamps Ops</span>
              <span>/</span>
              <span>Administration</span>
              <span>/</span>
              <span>Email Center</span>
            </div>
            <div className="mt-5 flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-accent/10">
                <Mail className="h-6 w-6 text-accent" aria-hidden />
              </span>
              <div>
                <h1 className="text-3xl font-bold tracking-normal">
                  Email Center
                </h1>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Send operational mail from Clamps Ops and keep delivery records
                  tied to the platform outbox.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full rounded-lg border bg-muted/30 p-4 lg:w-80">
            <div className="flex items-start gap-3">
              {status.configured ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-success" aria-hidden />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 text-warning" aria-hidden />
              )}
              <div>
                <p className="text-sm font-semibold">
                  {status.configured ? "Ready to send" : "Configuration needed"}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Provider: {providerLabels[status.provider]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {params?.sent ? (
        <div className="rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm font-medium text-success">
          Email sent and logged successfully.
        </div>
      ) : null}

      {params?.error ? (
        <div className="rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm font-medium text-warning">
          {params.error}
        </div>
      ) : null}

      <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <article className="rounded-lg border bg-card p-6 shadow-sm shadow-slate-200/60">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
              <Send className="h-5 w-5 text-primary" aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-semibold">Compose Email</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Use commas, semicolons, or new lines for multiple recipients.
              </p>
            </div>
          </div>

          <form action={sendEmailFormAction} className="mt-6 space-y-5">
            <label className="block">
              <span className="text-sm font-semibold">To</span>
              <textarea
                className="mt-2 min-h-20 w-full resize-y rounded-md border bg-background px-3 py-2 text-sm outline-none focus:border-ring"
                name="to"
                placeholder="customer@example.com"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold">Cc</span>
              <textarea
                className="mt-2 min-h-16 w-full resize-y rounded-md border bg-background px-3 py-2 text-sm outline-none focus:border-ring"
                name="cc"
                placeholder="team@example.com"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold">Subject</span>
              <input
                className="mt-2 h-11 w-full rounded-md border bg-background px-3 text-sm outline-none focus:border-ring"
                name="subject"
                placeholder="Quotation from Clamps Engineering"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold">Message</span>
              <textarea
                className="mt-2 min-h-48 w-full resize-y rounded-md border bg-background px-3 py-2 text-sm leading-6 outline-none focus:border-ring"
                name="body"
                placeholder="Write the message body..."
                required
              />
            </label>

            <div className="flex justify-end">
              <Button disabled={!status.configured} type="submit">
                <Send className="h-4 w-4" aria-hidden />
                Send Email
              </Button>
            </div>
          </form>
        </article>

        <aside className="space-y-6">
          <article className="rounded-lg border bg-card p-5 shadow-sm shadow-slate-200/60">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-muted">
                <ServerCog className="h-5 w-5 text-muted-foreground" aria-hidden />
              </span>
              <div>
                <h2 className="text-xl font-semibold">Provider Setup</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Current sender: {config.fromEmail || "not configured"}
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-semibold">Provider variable</dt>
                <dd className="mt-1 text-muted-foreground">
                  EMAIL_PROVIDER=smtp, resend, or sendgrid
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Missing values</dt>
                <dd className="mt-1 text-muted-foreground">
                  {status.missing.length > 0
                    ? status.missing.join(", ")
                    : "None"}
                </dd>
              </div>
            </dl>
          </article>

          <article className="rounded-lg border bg-card p-5 shadow-sm shadow-slate-200/60">
            <h2 className="text-xl font-semibold">Recent Outbox</h2>
            <div className="mt-5 space-y-3">
              {recentMessages.length === 0 ? (
                <p className="rounded-lg bg-muted/40 p-4 text-sm leading-6 text-muted-foreground">
                  No email records yet.
                </p>
              ) : (
                recentMessages.map((message) => (
                  <div className="rounded-lg border bg-background p-4" key={message.id}>
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold leading-6">
                        {message.subject}
                      </p>
                      <span className="shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                        {message.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      {Array.isArray(message.recipients)
                        ? message.recipients.join(", ")
                        : "Recipients recorded"}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      {message.provider} · {formatDate(message.sentAt ?? message.createdAt)}
                    </p>
                    {message.errorMessage ? (
                      <p className="mt-2 text-xs leading-5 text-warning">
                        {message.errorMessage}
                      </p>
                    ) : null}
                  </div>
                ))
              )}
            </div>
          </article>
        </aside>
      </section>
    </div>
  );
}
