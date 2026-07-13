import Link from "next/link";
import {
  ClipboardCheck,
  Database,
  FileText,
  Gauge,
  Package,
  PackageCheck,
  Settings,
} from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { MetricCard } from "@/components/shared/metric-card";
import { prisma } from "@/server/database/prisma";

export const dynamic = "force-dynamic";

const controlPanels = [
  {
    description: "Requests awaiting review",
    href: "/operations/material-requests",
    icon: ClipboardCheck,
    label: "Approvals",
  },
  {
    description: "Open delivery records",
    href: "/operations/projects",
    icon: Gauge,
    label: "Projects",
  },
  {
    description: "Customer billing status",
    href: "/finance/invoices",
    icon: FileText,
    label: "Invoices",
  },
  {
    description: "Stock and reorder checks",
    href: "/operations/inventory",
    icon: Package,
    label: "Inventory",
  },
  {
    description: "Executive reporting",
    href: "/reports",
    icon: Database,
    label: "Reports",
  },
  {
    description: "System configuration",
    href: "/administration",
    icon: Settings,
    label: "Administration",
  },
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
      <section className="rounded-md border bg-card p-5 shadow-sm shadow-slate-200/40 md:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Clamps Ops / Management
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-normal text-foreground md:text-3xl">
              Administration Dashboard
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground md:text-base">
              Daily control view for commercial pipeline, delivery, purchasing,
              inventory, finance, and employee accountability.
            </p>
          </div>
          <dl className="grid min-w-full grid-cols-2 gap-3 rounded-md border bg-background p-4 sm:min-w-[430px]">
            <div>
              <dt className="text-xs font-medium text-muted-foreground">
                Active projects
              </dt>
              <dd className="mt-1 text-2xl font-semibold">{activeProjects}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted-foreground">
                Pending approvals
              </dt>
              <dd className="mt-1 text-2xl font-semibold">{pendingApprovals}</dd>
            </div>
            <div className="col-span-2 border-t pt-3">
              <dt className="text-xs font-medium text-muted-foreground">
                Data refreshed
              </dt>
              <dd className="mt-1 text-sm font-semibold">{formatDate(new Date())}</dd>
            </div>
          </dl>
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

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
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

        <article className="rounded-lg border bg-card p-5 shadow-sm shadow-slate-200/60">
          <div>
            <h2 className="text-xl font-semibold">Management Controls</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Direct access to the operating areas that need supervision.
            </p>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {controlPanels.map((panel) => {
              const Icon = panel.icon;

              return (
                <Link
                  className="group flex min-h-20 items-start gap-3 rounded-md border bg-background p-4 transition-colors hover:border-primary/40 hover:bg-secondary"
                  href={panel.href}
                  key={panel.href}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border bg-card text-primary">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-5 group-hover:text-primary">
                      {panel.label}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                      {panel.description}
                    </span>
                  </span>
                </Link>
              );
            })}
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
