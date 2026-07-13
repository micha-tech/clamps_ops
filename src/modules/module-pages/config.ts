import { prisma } from "@/server/database/prisma";
import { type RecordEntryModule } from "@/components/shared/record-entry-panel";

type PageMetric = {
  label: string;
  value: string;
  detail: string;
  tone?: "neutral" | "success" | "warning" | "danger";
};

export type ModulePageConfig = {
  title: string;
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  emptyTitle: string;
  emptyDescription: string;
  recordEntry?: RecordEntryModule;
  getMetrics: () => Promise<PageMetric[]>;
};

const countMetric = (
  label: string,
  value: number,
  detail: string,
  tone?: PageMetric["tone"],
) => ({
  detail,
  label,
  tone,
  value: String(value),
});

export const modulePageConfigs = {
  leads: {
    title: "Leads",
    description: "Capture and qualify new sales enquiries.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Sales" }, { label: "Leads" }],
    emptyTitle: "No leads yet",
    emptyDescription: "New sales enquiries will appear here after they are captured.",
    recordEntry: "leads",
    getMetrics: async () => [
      countMetric("Total leads", await prisma.lead.count(), "All lead records."),
      countMetric("Open leads", await prisma.lead.count({ where: { status: { notIn: ["Converted", "Lost", "Cancelled"] } } }), "Leads still requiring action.", "warning"),
    ],
  },
  opportunities: {
    title: "Opportunities",
    description: "Track qualified opportunities and pipeline movement.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Sales" }, { label: "Opportunities" }],
    emptyTitle: "No opportunities yet",
    emptyDescription: "Qualified sales opportunities will appear here.",
    getMetrics: async () => [
      countMetric("Total opportunities", await prisma.opportunity.count(), "All opportunity records."),
      countMetric("Active opportunities", await prisma.opportunity.count({ where: { stage: { notIn: ["Won", "Lost", "Cancelled"] } } }), "Opportunities not closed.", "success"),
    ],
  },
  customers: {
    title: "Customers",
    description: "Manage internal customer records and contacts.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Sales" }, { label: "Customers" }],
    emptyTitle: "No customers yet",
    emptyDescription: "Customer records will appear here after they are created.",
    recordEntry: "customers",
    getMetrics: async () => [
      countMetric("Customers", await prisma.customer.count(), "All customer records."),
      countMetric("Contacts", await prisma.customerContact.count(), "Customer contact people."),
    ],
  },
  quotations: {
    title: "Quotations",
    description: "Prepare, approve, issue, and revise customer quotations.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Sales" }, { label: "Quotations" }],
    emptyTitle: "No quotations yet",
    emptyDescription: "Draft and issued quotations will appear here.",
    recordEntry: "quotations",
    getMetrics: async () => [
      countMetric("Quotations", await prisma.quotation.count(), "All quotation records."),
      countMetric("Awaiting approval", await prisma.quotation.count({ where: { status: "Submitted" } }), "Submitted quotations.", "warning"),
    ],
  },
  salesOrders: {
    title: "Sales Orders",
    description: "Manage accepted customer orders.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Sales" }, { label: "Sales Orders" }],
    emptyTitle: "No sales orders yet",
    emptyDescription: "Accepted quotation conversions and product orders will appear here.",
    getMetrics: async () => [
      countMetric("Sales orders", await prisma.salesOrder.count(), "All sales order records."),
      countMetric("Open orders", await prisma.salesOrder.count({ where: { status: { notIn: ["Completed", "Cancelled"] } } }), "Orders still in progress."),
    ],
  },
  catalogue: {
    title: "Products & Services",
    description: "Maintain the internal product and service catalogue.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Sales" }, { label: "Products & Services" }],
    emptyTitle: "No catalogue items yet",
    emptyDescription: "Products and services will appear here after they are configured.",
    getMetrics: async () => [
      countMetric("Products", await prisma.product.count(), "Product catalogue items."),
      countMetric("Services", await prisma.service.count(), "Service catalogue items."),
    ],
  },
  salesActivities: {
    title: "Sales Activities",
    description: "Track calls, follow-ups, meetings, and site visits.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Sales" }, { label: "Sales Activities" }],
    emptyTitle: "No sales activities yet",
    emptyDescription: "Follow-ups and customer interactions will appear here.",
    getMetrics: async () => [
      countMetric("Activities", await prisma.salesActivity.count(), "Sales activity records."),
      countMetric("Site visits", await prisma.siteVisit.count(), "Recorded site visits."),
    ],
  },
  projects: {
    title: "Projects",
    description: "Plan and execute engineering projects.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Operations" }, { label: "Projects" }],
    emptyTitle: "No projects yet",
    emptyDescription: "Projects will appear here after quotations or sales orders are converted.",
    getMetrics: async () => [
      countMetric("Projects", await prisma.project.count(), "All project records."),
      countMetric("Active projects", await prisma.project.count({ where: { status: { notIn: ["Completed", "Closed", "Cancelled"] } } }), "Projects still active.", "success"),
    ],
  },
  tasks: {
    title: "Tasks",
    description: "Assign, coordinate, and review work.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Operations" }, { label: "Tasks" }],
    emptyTitle: "No tasks yet",
    emptyDescription: "Assigned work items will appear here.",
    getMetrics: async () => [
      countMetric("Tasks", await prisma.task.count(), "All task records."),
      countMetric("Open tasks", await prisma.task.count({ where: { status: { notIn: ["Completed", "Cancelled"] } } }), "Tasks still open.", "warning"),
    ],
  },
  materialRequests: {
    title: "Material Requests",
    description: "Request, approve, and track materials.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Operations" }, { label: "Material Requests" }],
    emptyTitle: "No material requests yet",
    emptyDescription: "Employee material requests will appear here.",
    getMetrics: async () => [
      countMetric("Requests", await prisma.materialRequest.count(), "All material request records."),
      countMetric("Pending approval", await prisma.materialRequest.count({ where: { status: { in: ["Submitted", "Pending Approval"] } } }), "Requests awaiting decision.", "warning"),
    ],
  },
  procurement: {
    title: "Procurement",
    description: "Manage purchase orders and goods receiving.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Operations" }, { label: "Procurement" }],
    emptyTitle: "No procurement records yet",
    emptyDescription: "Purchase orders and goods received notes will appear here.",
    getMetrics: async () => [
      countMetric("Purchase orders", await prisma.purchaseOrder.count(), "All purchase orders."),
      countMetric("Goods received", await prisma.goodsReceivedNote.count(), "Goods received notes."),
    ],
  },
  inventory: {
    title: "Inventory",
    description: "Track stock items, reservations, and stock movements.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Operations" }, { label: "Inventory" }],
    emptyTitle: "No inventory items yet",
    emptyDescription: "Inventory items will appear here after stock is configured or received.",
    getMetrics: async () => [
      countMetric("Items", await prisma.inventoryItem.count(), "Inventory item records."),
      countMetric("Movements", await prisma.stockMovement.count(), "Stock movement history."),
    ],
  },
  logistics: {
    title: "Logistics",
    description: "Plan deliveries and capture proof of delivery.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Operations" }, { label: "Logistics" }],
    emptyTitle: "No deliveries yet",
    emptyDescription: "Delivery records will appear here.",
    getMetrics: async () => [
      countMetric("Deliveries", await prisma.delivery.count(), "All delivery records."),
      countMetric("Proofs", await prisma.proofOfDelivery.count(), "Proofs of delivery."),
    ],
  },
  support: {
    title: "Customer Support",
    description: "Track complaints, technical issues, and service requests.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Operations" }, { label: "Customer Support" }],
    emptyTitle: "No support tickets yet",
    emptyDescription: "Customer support tickets will appear here.",
    getMetrics: async () => [
      countMetric("Tickets", await prisma.supportTicket.count(), "All support tickets."),
      countMetric("Open tickets", await prisma.supportTicket.count({ where: { status: { notIn: ["Resolved", "Closed"] } } }), "Tickets still open.", "warning"),
    ],
  },
  invoices: {
    title: "Invoices",
    description: "Create, approve, and issue customer invoices.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Finance" }, { label: "Invoices" }],
    emptyTitle: "No invoices yet",
    emptyDescription: "Customer invoices will appear here.",
    recordEntry: "invoices",
    getMetrics: async () => [
      countMetric("Invoices", await prisma.invoice.count(), "All invoice records."),
      countMetric("Open invoices", await prisma.invoice.count({ where: { status: { notIn: ["Paid", "Cancelled"] } } }), "Invoices not fully closed.", "warning"),
    ],
  },
  payments: {
    title: "Payments",
    description: "Record customer payments and allocations.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Finance" }, { label: "Payments" }],
    emptyTitle: "No payments yet",
    emptyDescription: "Recorded payments will appear here.",
    getMetrics: async () => [
      countMetric("Payments", await prisma.payment.count(), "All payment records."),
      countMetric("Allocations", await prisma.paymentAllocation.count(), "Invoice payment allocations."),
    ],
  },
  receipts: {
    title: "Receipts",
    description: "View issued receipts for posted payments.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Finance" }, { label: "Receipts" }],
    emptyTitle: "No receipts yet",
    emptyDescription: "Generated receipts will appear here after payments are posted.",
    getMetrics: async () => [
      countMetric("Receipts", await prisma.receipt.count(), "Issued receipts."),
      countMetric("Payments", await prisma.payment.count(), "Source payment records."),
    ],
  },
  expenses: {
    title: "Expenses",
    description: "Submit, approve, and track expenses.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Finance" }, { label: "Expenses" }],
    emptyTitle: "No expenses yet",
    emptyDescription: "Expense claims and company expenses will appear here.",
    getMetrics: async () => [
      countMetric("Expenses", await prisma.expense.count(), "All expense records."),
      countMetric("Pending approval", await prisma.expense.count({ where: { status: "Submitted" } }), "Submitted expenses.", "warning"),
    ],
  },
  vendorBills: {
    title: "Vendor Bills",
    description: "Track supplier bills and payment status.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Finance" }, { label: "Vendor Bills" }],
    emptyTitle: "No vendor bills yet",
    emptyDescription: "Supplier bills will appear here.",
    getMetrics: async () => [
      countMetric("Vendor bills", await prisma.vendorBill.count(), "All vendor bills."),
      countMetric("Vendors", await prisma.vendor.count(), "Vendor records."),
    ],
  },
  accounts: {
    title: "Accounts",
    description: "Maintain chart of accounts, journals, and bank accounts.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Finance" }, { label: "Accounts" }],
    emptyTitle: "No accounts configured yet",
    emptyDescription: "Chart of accounts and journal entries will appear here.",
    getMetrics: async () => [
      countMetric("Accounts", await prisma.account.count(), "Chart of accounts."),
      countMetric("Journal entries", await prisma.journalEntry.count(), "Ledger entries."),
      countMetric("Bank accounts", await prisma.bankAccount.count(), "Bank and cash accounts."),
    ],
  },
  financeReports: {
    title: "Finance Reports",
    description: "Review receivables, payables, cash flow, and performance.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Finance" }, { label: "Finance Reports" }],
    emptyTitle: "No finance report data yet",
    emptyDescription: "Finance reports will populate after invoices, payments, expenses, and bills are recorded.",
    getMetrics: async () => [
      countMetric("Invoices", await prisma.invoice.count(), "Invoice records available for reports."),
      countMetric("Payments", await prisma.payment.count(), "Payment records available for reports."),
      countMetric("Expenses", await prisma.expense.count(), "Expense records available for reports."),
    ],
  },
  documents: {
    title: "Documents",
    description: "Control document metadata, versions, approvals, and secure downloads.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Documents" }],
    emptyTitle: "No documents yet",
    emptyDescription: "Uploaded and generated documents will appear here.",
    getMetrics: async () => [
      countMetric("Documents", await prisma.document.count(), "All document records."),
      countMetric("Versions", await prisma.documentVersion.count(), "Stored document versions."),
      countMetric("Categories", await prisma.documentCategory.count(), "Configured document categories."),
    ],
  },
  employees: {
    title: "Employees",
    description: "Manage employees, departments, roles, and account status.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Employees" }],
    emptyTitle: "No employee records beyond configured accounts",
    emptyDescription: "Employee records created by administrators will appear here.",
    recordEntry: "employees",
    getMetrics: async () => [
      countMetric("Employees", await prisma.employee.count(), "All employee records."),
      countMetric("Departments", await prisma.department.count(), "Configured departments."),
      countMetric("Roles", await prisma.role.count(), "Configured access roles."),
    ],
  },
  reports: {
    title: "Reports",
    description: "Review sales, operations, procurement, inventory, employee, and executive reports.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Reports" }],
    emptyTitle: "No report data yet",
    emptyDescription: "Reports will populate after business records are created.",
    getMetrics: async () => [
      countMetric("Customers", await prisma.customer.count(), "Customer records available for reports."),
      countMetric("Projects", await prisma.project.count(), "Project records available for reports."),
      countMetric("Invoices", await prisma.invoice.count(), "Invoice records available for reports."),
    ],
  },
  administration: {
    title: "Administration",
    description: "Configure company settings, roles, permissions, sequences, and system controls.",
    breadcrumbs: [{ label: "Clamps Ops" }, { label: "Administration" }],
    emptyTitle: "Administration is ready",
    emptyDescription: "Configuration records are present. Management screens will be added as workflows are completed.",
    recordEntry: "administration",
    getMetrics: async () => [
      countMetric("Permissions", await prisma.permission.count(), "Configured permission codes."),
      countMetric("Number sequences", await prisma.numberSequence.count(), "Configured business numbering sequences."),
      countMetric("Settings", await prisma.systemSetting.count(), "System setting records."),
    ],
  },
} satisfies Record<string, ModulePageConfig>;
