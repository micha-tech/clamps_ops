import { ClipboardCheck, PackageCheck } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { PageHeader } from "@/components/layout/page-header";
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
      <PageHeader
        breadcrumbs={[{ label: "Clamps Ops" }, { label: "Dashboard" }]}
        description="Daily operating view for sales, projects, procurement, inventory, finance, and employee accountability."
        title="Executive Dashboard"
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <article className="rounded-md border bg-card p-5 shadow-sm">
          <div>
            <h2 className="text-xl font-semibold">Operating Workflow</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Major records stay connected from first contact through support.
            </p>
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((item, index) => (
              <li className="rounded-md border bg-background p-4" key={item}>
                <span className="text-xs font-semibold text-muted-foreground">
                  Step {index + 1}
                </span>
                <p className="mt-2 text-sm font-semibold">{item}</p>
              </li>
            ))}
          </ol>
        </article>

        <article className="rounded-md border bg-card p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <ClipboardCheck className="mt-1 h-5 w-5 text-accent" aria-hidden />
            <div>
              <h2 className="text-xl font-semibold">Work Requiring Action</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Open tasks from the live database.
              </p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {dueTasks.length === 0 ? (
              <EmptyState
                description="No open tasks have been created yet."
                title="No work items"
              />
            ) : (
              dueTasks.map((task) => (
                <div className="rounded-md border bg-background p-4" key={task.title}>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-semibold leading-6">
                      {task.title}
                    </h3>
                    <span className="text-xs font-medium text-muted-foreground">
                      {task.priority}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {task.dueDate ? task.dueDate.toLocaleDateString("en-NG") : "No due date"}
                  </p>
                </div>
              ))
            )}
          </div>
        </article>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <article className="rounded-md border bg-card p-5 shadow-sm lg:col-span-2">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <div className="mt-5">
            {recentActivity.length === 0 ? (
              <EmptyState
                description="Audit events will appear here after real activity is recorded."
                title="No activity yet"
              />
            ) : (
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div
                    className="flex gap-3"
                    key={`${activity.module}-${activity.recordType}-${activity.action}`}
                  >
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-accent" />
                    <p className="text-sm leading-6 text-muted-foreground">
                      {activity.action} in {activity.module}: {activity.recordType}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </article>
        <article className="rounded-md border bg-card p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <PackageCheck className="mt-1 h-5 w-5 text-success" aria-hidden />
            <div>
              <h2 className="text-xl font-semibold">Inventory Health</h2>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {lowStockItems === 0
                  ? "No low-stock inventory items are currently recorded."
                  : `${lowStockItems} inventory item${lowStockItems === 1 ? "" : "s"} at or below reorder level.`}
              </p>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
