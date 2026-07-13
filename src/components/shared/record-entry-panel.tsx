import { Check, PlusCircle, ShieldCheck, UserCog, X } from "lucide-react";
import Link from "next/link";
import { StatusBadge } from "@/components/ui/status-badge";
import { Button } from "@/components/ui/button";
import {
  assignEmployeeRoleAction,
  createCustomerAction,
  createDepartmentAction,
  createEmployeeAction,
  createInvoiceAction,
  createLeadAction,
  createQuotationAction,
  createRoleAction,
  decideInvoiceAction,
  decideMaterialRequestAction,
  decideQuotationAction,
  updateRolePermissionAction,
} from "@/server/actions/records";
import { prisma } from "@/server/database/prisma";

export type RecordEntryModule =
  | "administration"
  | "customers"
  | "employees"
  | "invoices"
  | "leads"
  | "quotations";

type RecordEntryPanelProps = {
  created?: string;
  error?: string;
  module: RecordEntryModule;
};

const inputClass =
  "h-10 rounded-md border bg-background px-3 text-sm outline-none transition-colors focus:border-primary";
const textareaClass =
  "min-h-24 rounded-md border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-primary";

function Field({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-foreground">
      <span>{label}</span>
      {children}
    </label>
  );
}

function FormShell({
  action,
  children,
  submitLabel,
  title,
}: {
  action: (formData: FormData) => Promise<void>;
  children: React.ReactNode;
  submitLabel: string;
  title: string;
}) {
  return (
    <form action={action} className="rounded-md border bg-card p-5">
      <div className="mb-5 flex items-center gap-2">
        <PlusCircle className="h-5 w-5 text-accent" aria-hidden />
        <h2 className="text-base font-semibold">{title}</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
      <div className="mt-5 flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}

function Message({ created, error }: { created?: string; error?: string }) {
  if (error) {
    return (
      <div className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
        {error}
      </div>
    );
  }

  if (created) {
    return (
      <div className="rounded-md border border-success/40 bg-success/10 px-4 py-3 text-sm font-medium text-success">
        New {created} record created.
      </div>
    );
  }

  return null;
}

function formatCurrency(value: unknown) {
  const amount = Number(value ?? 0);

  return new Intl.NumberFormat("en-NG", {
    currency: "NGN",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(Number.isFinite(amount) ? amount : 0);
}

function formatDate(value?: Date | null) {
  if (!value) {
    return "Not set";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(value);
}

function RecentList({
  empty,
  rows,
  title,
}: {
  empty: string;
  rows: { detail: string; meta?: string; title: string }[];
  title: string;
}) {
  return (
    <section className="rounded-md border bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">{title}</h2>
        <span className="rounded-full border bg-background px-2.5 py-1 text-xs font-semibold text-muted-foreground">
          {rows.length}
        </span>
      </div>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-muted-foreground">{empty}</p>
      ) : (
        <div className="mt-4 divide-y rounded-md border bg-background">
          {rows.map((row) => (
            <div className="grid gap-1 p-4" key={`${row.title}-${row.detail}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold">{row.title}</p>
                {row.meta ? (
                  <span className="text-xs font-medium text-muted-foreground">
                    {row.meta}
                  </span>
                ) : null}
              </div>
              <p className="text-sm leading-6 text-muted-foreground">{row.detail}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function ActionCard({
  children,
  icon,
  title,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <section className="rounded-md border bg-card p-5">
      <div className="mb-5 flex items-center gap-2">
        {icon}
        <h2 className="text-base font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function DecisionButtons({
  action,
  id,
}: {
  action: (formData: FormData) => Promise<void>;
  id: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <form action={action}>
        <input name="id" type="hidden" value={id} />
        <input name="intent" type="hidden" value="approve" />
        <Button size="sm" type="submit">
          <Check className="h-4 w-4" aria-hidden />
          Approve
        </Button>
      </form>
      <form action={action}>
        <input name="id" type="hidden" value={id} />
        <input name="intent" type="hidden" value="reject" />
        <Button size="sm" type="submit" variant="outline">
          <X className="h-4 w-4" aria-hidden />
          Reject
        </Button>
      </form>
    </div>
  );
}

function ApprovalList({
  empty,
  items,
  title,
}: {
  empty: string;
  items: {
    action: (formData: FormData) => Promise<void>;
    amount?: string;
    detail: string;
    id: string;
    status: string;
    title: string;
  }[];
  title: string;
}) {
  return (
    <section className="rounded-md border bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold">{title}</h2>
        <span className="rounded-full border bg-background px-2.5 py-1 text-xs font-semibold text-muted-foreground">
          {items.length}
        </span>
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-muted-foreground">{empty}</p>
      ) : (
        <div className="mt-4 space-y-3">
          {items.map((item) => (
            <article className="rounded-md border bg-background p-4" key={item.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <StatusBadge tone="warning">{item.status}</StatusBadge>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.detail}
                  </p>
                  {item.amount ? (
                    <p className="mt-1 text-sm font-semibold">{item.amount}</p>
                  ) : null}
                </div>
                <DecisionButtons action={item.action} id={item.id} />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

async function LeadEntry() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      companyName: true,
      contactName: true,
      estimatedValue: true,
      leadNumber: true,
      status: true,
    },
    take: 6,
  });

  return (
    <>
      <FormShell
        action={createLeadAction}
        submitLabel="Create lead"
        title="Add lead"
      >
        <Field label="Company name">
          <input className={inputClass} name="companyName" required />
        </Field>
        <Field label="Contact name">
          <input className={inputClass} name="contactName" />
        </Field>
        <Field label="Email">
          <input className={inputClass} name="email" type="email" />
        </Field>
        <Field label="Phone">
          <input className={inputClass} name="phone" />
        </Field>
        <Field label="Source">
          <input className={inputClass} name="source" placeholder="Referral, website, walk-in" />
        </Field>
        <Field label="Estimated value">
          <input className={inputClass} min="0" name="estimatedValue" step="0.01" type="number" />
        </Field>
        <Field label="Requirement">
          <textarea className={textareaClass} name="requirement" />
        </Field>
      </FormShell>
      <RecentList
        empty="No lead records have been created yet."
        rows={leads.map((lead) => ({
          detail: `${lead.contactName ?? "No contact"} - ${formatCurrency(lead.estimatedValue)}`,
          meta: lead.status,
          title: `${lead.leadNumber} - ${lead.companyName}`,
        }))}
        title="Recent leads"
      />
    </>
  );
}

async function CustomerEntry() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      customerNumber: true,
      email: true,
      name: true,
      phone: true,
      status: true,
    },
    take: 6,
  });

  return (
    <>
      <FormShell
        action={createCustomerAction}
        submitLabel="Create customer"
        title="Add customer"
      >
        <Field label="Customer name">
          <input className={inputClass} name="name" required />
        </Field>
        <Field label="Type">
          <input className={inputClass} name="type" placeholder="Company, individual, government" />
        </Field>
        <Field label="Email">
          <input className={inputClass} name="email" type="email" />
        </Field>
        <Field label="Phone">
          <input className={inputClass} name="phone" />
        </Field>
        <Field label="Industry">
          <input className={inputClass} name="industry" />
        </Field>
        <Field label="Address">
          <textarea className={textareaClass} name="address" />
        </Field>
      </FormShell>
      <RecentList
        empty="No customer records have been created yet."
        rows={customers.map((customer) => ({
          detail: [customer.email, customer.phone].filter(Boolean).join(" - ") || "No contact details",
          meta: customer.status,
          title: `${customer.customerNumber ?? "Unnumbered"} - ${customer.name}`,
        }))}
        title="Recent customers"
      />
    </>
  );
}

async function QuotationEntry() {
  const [customers, quotations] = await Promise.all([
    prisma.customer.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
      take: 100,
      where: { deletedAt: null },
    }),
    prisma.quotation.findMany({
      include: { customer: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
  ]);

  return (
    <>
      <FormShell
        action={createQuotationAction}
        submitLabel="Create quotation"
        title="Add quotation"
      >
        <Field label="Customer">
          <select className={inputClass} disabled={customers.length === 0} name="customerId" required>
            <option value="">Select customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Issue date">
          <input className={inputClass} name="issueDate" type="date" />
        </Field>
        <Field label="Valid until">
          <input className={inputClass} name="validUntil" type="date" />
        </Field>
        <Field label="Line description">
          <input className={inputClass} name="description" required />
        </Field>
        <Field label="Quantity">
          <input className={inputClass} defaultValue="1" min="0.001" name="quantity" required step="0.001" type="number" />
        </Field>
        <Field label="Unit price">
          <input className={inputClass} defaultValue="0" min="0" name="unitPrice" required step="0.01" type="number" />
        </Field>
        <Field label="Discount">
          <input className={inputClass} defaultValue="0" min="0" name="discount" step="0.01" type="number" />
        </Field>
        <Field label="Tax">
          <input className={inputClass} defaultValue="0" min="0" name="tax" step="0.01" type="number" />
        </Field>
      </FormShell>
      {customers.length === 0 ? (
        <p className="rounded-md border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          Create a <Link className="font-semibold text-primary" href="/sales/customers">customer</Link> before adding quotations.
        </p>
      ) : null}
      <RecentList
        empty="No quotations have been created yet."
        rows={quotations.map((quotation) => ({
          detail: `${quotation.customer.name} - ${formatCurrency(quotation.total)}`,
          meta: quotation.status,
          title: quotation.quotationNumber,
        }))}
        title="Recent quotations"
      />
    </>
  );
}

async function InvoiceEntry() {
  const [customers, invoices] = await Promise.all([
    prisma.customer.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
      take: 100,
      where: { deletedAt: null },
    }),
    prisma.invoice.findMany({
      include: { customer: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
  ]);

  return (
    <>
      <FormShell
        action={createInvoiceAction}
        submitLabel="Create invoice"
        title="Add invoice"
      >
        <Field label="Customer">
          <select className={inputClass} disabled={customers.length === 0} name="customerId" required>
            <option value="">Select customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Issue date">
          <input className={inputClass} name="issueDate" type="date" />
        </Field>
        <Field label="Due date">
          <input className={inputClass} name="dueDate" type="date" />
        </Field>
        <Field label="Line description">
          <input className={inputClass} name="description" required />
        </Field>
        <Field label="Quantity">
          <input className={inputClass} defaultValue="1" min="0.001" name="quantity" required step="0.001" type="number" />
        </Field>
        <Field label="Unit price">
          <input className={inputClass} defaultValue="0" min="0" name="unitPrice" required step="0.01" type="number" />
        </Field>
        <Field label="Discount">
          <input className={inputClass} defaultValue="0" min="0" name="discount" step="0.01" type="number" />
        </Field>
        <Field label="Tax">
          <input className={inputClass} defaultValue="0" min="0" name="tax" step="0.01" type="number" />
        </Field>
      </FormShell>
      {customers.length === 0 ? (
        <p className="rounded-md border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          Create a <Link className="font-semibold text-primary" href="/sales/customers">customer</Link> before adding invoices.
        </p>
      ) : null}
      <RecentList
        empty="No invoices have been created yet."
        rows={invoices.map((invoice) => ({
          detail: `${invoice.customer.name} - Balance ${formatCurrency(invoice.balance)}`,
          meta: invoice.status,
          title: `${invoice.invoiceNumber} - ${formatDate(invoice.dueDate)}`,
        }))}
        title="Recent invoices"
      />
    </>
  );
}

async function EmployeeEntry() {
  const [departments, roles, employees] = await Promise.all([
    prisma.department.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
      where: { isActive: true },
    }),
    prisma.role.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true },
    }),
    prisma.employee.findMany({
      include: {
        department: { select: { name: true } },
        roles: { include: { role: { select: { name: true } } } },
      },
      orderBy: { createdAt: "desc" },
      take: 6,
      where: { deletedAt: null },
    }),
  ]);

  return (
    <>
      <FormShell
        action={createEmployeeAction}
        submitLabel="Create employee"
        title="Add employee"
      >
        <Field label="First name">
          <input className={inputClass} name="firstName" required />
        </Field>
        <Field label="Last name">
          <input className={inputClass} name="lastName" required />
        </Field>
        <Field label="Work email">
          <input className={inputClass} name="workEmail" required type="email" />
        </Field>
        <Field label="Phone">
          <input className={inputClass} name="phoneNumber" />
        </Field>
        <Field label="Department">
          <select className={inputClass} name="departmentId">
            <option value="">No department</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Role">
          <select className={inputClass} name="roleId">
            <option value="">No role yet</option>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </Field>
      </FormShell>
      <RecentList
        empty="No employee records have been created yet."
        rows={employees.map((employee) => ({
          detail: `${employee.workEmail} - ${employee.department?.name ?? "No department"} - ${
            employee.roles.map((role) => role.role.name).join(", ") || "No role"
          }`,
          meta: employee.accountStatus,
          title: `${employee.employeeNumber} - ${employee.firstName} ${employee.lastName}`,
        }))}
        title="Recent employees"
      />
    </>
  );
}

async function AdministrationEntry() {
  const [
    departments,
    roles,
    permissions,
    employees,
    quotations,
    materialRequests,
    invoices,
  ] = await Promise.all([
    prisma.department.findMany({
      orderBy: { createdAt: "desc" },
      select: { id: true, isActive: true, name: true },
      take: 25,
    }),
    prisma.role.findMany({
      include: {
        permissions: {
          include: {
            permission: true,
          },
          orderBy: {
            permission: {
              code: "asc",
            },
          },
        },
      },
      orderBy: { name: "asc" },
    }),
    prisma.permission.findMany({
      orderBy: [{ module: "asc" }, { code: "asc" }],
      select: { code: true, id: true, module: true },
    }),
    prisma.employee.findMany({
      include: {
        department: { select: { name: true } },
        roles: { include: { role: { select: { name: true } } } },
      },
      orderBy: [{ firstName: "asc" }, { lastName: "asc" }],
      take: 100,
      where: { deletedAt: null },
    }),
    prisma.quotation.findMany({
      include: { customer: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 8,
      where: { status: { in: ["Draft", "Submitted", "Pending Approval"] } },
    }),
    prisma.materialRequest.findMany({
      include: {
        items: { select: { description: true, quantity: true, unit: true }, take: 3 },
        project: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 8,
      where: { status: { in: ["Submitted", "Pending Approval"] } },
    }),
    prisma.invoice.findMany({
      include: { customer: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 8,
      where: { status: { in: ["Draft", "Submitted", "Pending Approval"] } },
    }),
  ]);

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-2">
        <FormShell
          action={createDepartmentAction}
          submitLabel="Create department"
          title="Add department"
        >
          <Field label="Department name">
            <input className={inputClass} name="name" required />
          </Field>
        </FormShell>
        <FormShell
          action={createRoleAction}
          submitLabel="Create role"
          title="Add role"
        >
          <Field label="Role name">
            <input className={inputClass} name="name" required />
          </Field>
          <Field label="Description">
            <input className={inputClass} name="description" />
          </Field>
        </FormShell>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ActionCard
          icon={<UserCog className="h-5 w-5 text-accent" aria-hidden />}
          title="Assign employee roles"
        >
          <form action={assignEmployeeRoleAction} className="grid gap-4 md:grid-cols-3">
            <Field label="Employee">
              <select className={inputClass} name="employeeId" required>
                <option value="">Select employee</option>
                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.firstName} {employee.lastName}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Role">
              <select className={inputClass} name="roleId" required>
                <option value="">Select role</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Scope">
              <select className={inputClass} name="scope" defaultValue="OWN">
                <option value="OWN">Own records</option>
                <option value="ASSIGNED">Assigned records</option>
                <option value="DEPARTMENT">Department</option>
                <option value="PROJECT">Project</option>
                <option value="ALL">All records</option>
              </select>
            </Field>
            <div className="md:col-span-3">
              <Button type="submit">Assign role</Button>
            </div>
          </form>
          <div className="mt-5 divide-y rounded-md border bg-background">
            {employees.slice(0, 8).map((employee) => (
              <div className="grid gap-1 p-4" key={employee.id}>
                <p className="text-sm font-semibold">
                  {employee.firstName} {employee.lastName}
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  {employee.workEmail} - {employee.department?.name ?? "No department"} -{" "}
                  {employee.roles.map((role) => role.role.name).join(", ") || "No role"}
                </p>
              </div>
            ))}
          </div>
        </ActionCard>

        <ActionCard
          icon={<ShieldCheck className="h-5 w-5 text-accent" aria-hidden />}
          title="Grant or remove role permissions"
        >
          <form action={updateRolePermissionAction} className="grid gap-4 md:grid-cols-2">
            <Field label="Role">
              <select className={inputClass} name="roleId" required>
                <option value="">Select role</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Permission">
              <select className={inputClass} name="permissionId" required>
                <option value="">Select permission</option>
                {permissions.map((permission) => (
                  <option key={permission.id} value={permission.id}>
                    {permission.code}
                  </option>
                ))}
              </select>
            </Field>
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <Button name="intent" type="submit" value="grant">
                Grant permission
              </Button>
              <Button name="intent" type="submit" value="revoke" variant="outline">
                Remove permission
              </Button>
            </div>
          </form>
          <div className="mt-5 space-y-3">
            {roles.slice(0, 6).map((role) => (
              <div className="rounded-md border bg-background p-4" key={role.id}>
                <p className="text-sm font-semibold">{role.name}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {role.permissions
                    .slice(0, 8)
                    .map((permission) => permission.permission.code)
                    .join(", ") || "No permissions assigned"}
                  {role.permissions.length > 8 ? "..." : ""}
                </p>
              </div>
            ))}
          </div>
        </ActionCard>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <ApprovalList
          empty="No quotations are waiting for administrator approval."
          items={quotations.map((quotation) => ({
            action: decideQuotationAction,
            amount: formatCurrency(quotation.total),
            detail: `${quotation.customer.name} - ${formatDate(quotation.createdAt)}`,
            id: quotation.id,
            status: quotation.status,
            title: quotation.quotationNumber,
          }))}
          title="Quotation approvals"
        />
        <ApprovalList
          empty="No material requests are waiting for administrator approval."
          items={materialRequests.map((request) => ({
            action: decideMaterialRequestAction,
            detail:
              request.items
                .map((item) => `${item.description} (${item.quantity}${item.unit ? ` ${item.unit}` : ""})`)
                .join(", ") || request.project?.name || "No items listed",
            id: request.id,
            status: request.status,
            title: request.requestNumber,
          }))}
          title="Material request approvals"
        />
        <ApprovalList
          empty="No invoices are waiting for administrator approval."
          items={invoices.map((invoice) => ({
            action: decideInvoiceAction,
            amount: formatCurrency(invoice.total),
            detail: `${invoice.customer.name} - due ${formatDate(invoice.dueDate)}`,
            id: invoice.id,
            status: invoice.status,
            title: invoice.invoiceNumber,
          }))}
          title="Invoice approvals"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <RecentList
          empty="No departments have been created yet."
          rows={departments.map((department) => ({
            detail: department.isActive ? "Active" : "Inactive",
            title: department.name,
          }))}
          title="Departments"
        />
        <RecentList
          empty="No roles have been created yet."
          rows={roles.map((role) => ({
            detail: role.description ?? "No description",
            meta: role.isSystem ? "System" : "Custom",
            title: role.name,
          }))}
          title="Roles"
        />
      </div>
    </>
  );
}

export async function RecordEntryPanel({
  created,
  error,
  module,
}: RecordEntryPanelProps) {
  const content = {
    administration: <AdministrationEntry />,
    customers: <CustomerEntry />,
    employees: <EmployeeEntry />,
    invoices: <InvoiceEntry />,
    leads: <LeadEntry />,
    quotations: <QuotationEntry />,
  }[module];

  return (
    <section className="mt-6 space-y-5">
      <div>
        <h2 className="text-xl font-semibold">Record Entry</h2>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          Add records directly from this administrator workspace.
        </p>
      </div>
      <Message created={created} error={error} />
      {content}
    </section>
  );
}
