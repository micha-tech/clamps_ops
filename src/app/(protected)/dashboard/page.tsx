import Image from "next/image";
import {
  ArrowRight,
  ClipboardCheck,
  PackageCheck,
  RadioTower,
  ShieldCheck,
} from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { MetricCard } from "@/components/shared/metric-card";
import { prisma } from "@/server/database/prisma";

export const dynamic = "force-dynamic";

const workflow = [
  "Lead",
  "Opportunity",
  "Costing",
  "Quotation",
  "Approval",
  "Project",
  "Invoice",
  "Payment",
];

function formatCurrency(value: unknown) {
  const amount = Number(value ?? 0);

  return new Intl.NumberFormat("en-NG", {
    currency: "NGN",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(Number.isFinite(amount) ? amount : 0);
}

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(value);
}

export default async function DashboardPage() {
  const [
    pipeline,
    receivables,
    activeProjects,
    pendingApprovals,
    dueTasks,
    lowStockItems,
    recentActivity,
  ] = await Promise.all([
    prisma.opportunity.aggregate({
      _sum: { value: true },
      where: { stage: { notIn: ["Won", "Lost", "Cancelled"] } },
    }),
    prisma.invoice.aggregate({
      _sum: { balance: true },
      where: { status: { notIn: ["Cancelled", "Draft"] } },
    }),
    prisma.project.count({
      where: { status: { notIn: ["Completed", "Closed", "Cancelled"] } },
    }),
    prisma.materialRequest.count({
      where: { status: { in: ["Submitted", "Pending Approval"] } },
    }),
    prisma.task.findMany({
      orderBy: [{ dueDate: "asc" }, { createdAt: "desc" }],
      select: {
        dueDate: true,
        priority: true,
        status: true,
        title: true,
      },
      take: 5,
      where: { status: { notIn: ["Completed", "Cancelled"] } },
    }),
    prisma.inventoryItem.count({
      where: {
        quantityOnHand: { lte: prisma.inventoryItem.fields.reorderLevel },
      },
    }),
    prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        action: true,
        module: true,
        recordType: true,
      },
      take: 5,
    }),
  ]);

  return (
    <>
      <section className="relative overflow-hidden rounded-md border bg-sidebar text-sidebar-foreground shadow-xl shadow-[#14393f]/10">
        <Image
          alt=""
          className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-20 lg:block"
          fill
          sizes="50vw"
          src="/engineering-leadership-team-wide.png"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,57,63,0.98)_0%,rgba(20,57,63,0.86)_58%,rgba(20,57,63,0.38)_100%)]" />
        <div className="relative grid gap-0 lg:grid-cols-[1fr_340px]">
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-muted-foreground">
              <span className="text-sidebar-muted">Clamps Ops</span>
              <ArrowRight className="h-4 w-4" aria-hidden />
              <span className="text-sidebar-muted">Dashboard</span>
            </div>

            <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-start">
              <Image
                className="h-16 w-16 shrink-0 rounded-md border border-white/30 bg-white p-2"
                src="/clamps-logo-mark.png"
                alt="Clamps Engineering logo mark"
                width={64}
                height={64}
                priority
              />
              <div className="max-w-4xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-sidebar-muted">
                    <RadioTower className="h-3.5 w-3.5 text-accent" aria-hidden />
                    Live operations view
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-sidebar-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden />
                    Production database
                  </span>
                </div>
                <h1 className="mt-4 text-3xl font-bold tracking-normal text-sidebar-foreground md:text-4xl">
                  Executive Dashboard
                </h1>
                <p className="mt-3 max-w-3xl text-base leading-7 text-sidebar-muted">
                  Daily operating view for sales, projects, procurement,
                  inventory, finance, and employee accountability.
                </p>
              </div>
            </div>
          </div>

          <aside className="border-t border-white/10 bg-white/10 p-6 backdrop-blur lg:border-l lg:border-t-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sidebar-muted">
              Snapshot
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-xs font-medium text-sidebar-muted">
                  Active projects
                </dt>
                <dd className="mt-2 text-2xl font-bold">{activeProjects}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-sidebar-muted">
                  Pending approvals
                </dt>
                <dd className="mt-2 text-2xl font-bold">{pendingApprovals}</dd>
              </div>
              <div className="col-span-2 border-t border-white/10 pt-4">
                <dt className="text-xs font-medium text-sidebar-muted">
                  Refreshed
                </dt>
                <dd className="mt-2 text-sm font-semibold">
                  {formatDate(new Date())}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          detail="Open opportunities currently in the database."
          label="Pipeline value"
          tone="success"
          value={formatCurrency(pipeline._sum.value)}
        />
        <MetricCard
          detail="Issued customer invoice balances."
          label="Receivables"
          tone="warning"
          value={formatCurrency(receivables._sum.balance)}
        />
        <MetricCard
          detail="Projects not marked completed, closed, or cancelled."
          label="Active projects"
          value={String(activeProjects)}
        />
        <MetricCard
          detail="Material requests waiting for approval."
          label="Pending approvals"
          tone={pendingApprovals > 0 ? "danger" : "neutral"}
          value={String(pendingApprovals)}
        />
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <article className="rounded-lg border bg-card p-5 shadow-sm shadow-slate-200/60">
          <div>
            <h2 className="text-xl font-semibold">Operating Workflow</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Major records stay connected from first contact through support.
            </p>
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {workflow.map((item, index) => (
              <li
                className="min-h-28 rounded-lg border bg-background p-4"
                key={item}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent">
                  {index + 1}
                </span>
                <p className="mt-4 text-sm font-semibold">{item}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Step {index + 1}
                </p>
              </li>
            ))}
          </ol>
        </article>

        <article className="rounded-lg border bg-card p-5 shadow-sm shadow-slate-200/60">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent/10">
                <ClipboardCheck className="h-5 w-5 text-accent" aria-hidden />
              </span>
              <div>
                <h2 className="text-xl font-semibold">Work Requiring Action</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Open tasks from the live database.
                </p>
              </div>
            </div>
            <span className="rounded-full border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
              {dueTasks.length}
            </span>
          </div>
          <div className="mt-5 space-y-3">
            {dueTasks.length === 0 ? (
              <div className="rounded-lg bg-muted/30 p-5">
                <EmptyState
                  description="No open tasks have been created yet."
                  title="No work items"
                />
              </div>
            ) : (
              dueTasks.map((task) => (
                <div className="rounded-lg border bg-background p-4" key={task.title}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold leading-6">
                      {task.title}
                    </h3>
                    <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                      {task.priority}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {task.dueDate
                      ? task.dueDate.toLocaleDateString("en-NG")
                      : "No due date"}
                  </p>
                </div>
              ))
            )}
          </div>
        </article>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <article className="rounded-lg border bg-card p-5 shadow-sm shadow-slate-200/60 lg:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Recent Activity</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Audit events from real user and system activity.
              </p>
            </div>
            <span className="rounded-full border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground">
              {recentActivity.length}
            </span>
          </div>
          <div className="mt-5">
            {recentActivity.length === 0 ? (
              <div className="rounded-lg bg-muted/30 p-5">
                <EmptyState
                  description="Audit events will appear here after real activity is recorded."
                  title="No activity yet"
                />
              </div>
            ) : (
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div
                    className="flex gap-3 rounded-lg border bg-background p-4"
                    key={`${activity.module}-${activity.recordType}-${activity.action}`}
                  >
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
                    <p className="text-sm leading-6 text-muted-foreground">
                      {activity.action} in {activity.module}: {activity.recordType}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </article>
        <article className="rounded-lg border bg-card p-5 shadow-sm shadow-slate-200/60">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-success/10">
              <PackageCheck className="h-5 w-5 text-success" aria-hidden />
            </span>
            <div>
              <h2 className="text-xl font-semibold">Inventory Health</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {lowStockItems === 0
                  ? "No low-stock inventory items are currently recorded."
                  : `${lowStockItems} inventory item${lowStockItems === 1 ? "" : "s"} at or below reorder level.`}
              </p>
            </div>
          </div>
          <div className="mt-6 border-t pt-5">
            <p className="text-sm font-semibold text-muted-foreground">
              Items below reorder level
            </p>
            <p className="mt-3 text-3xl font-bold leading-tight">{lowStockItems}</p>
          </div>
        </article>
      </section>
    </>
  );
}
