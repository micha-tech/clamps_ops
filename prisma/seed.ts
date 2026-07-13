import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const departments = [
  "Management",
  "Sales and Business Development",
  "Engineering and Projects",
  "Procurement and Inventory",
  "Finance and Administration",
];

const roles = [
  "System Administrator",
  "Management",
  "Sales",
  "Project Manager",
  "Engineer / Employee",
  "Procurement",
  "Finance and Administration",
  "Document Controller",
];

const permissions = [
  ["employees.view", "Employee records can be viewed", "employees"],
  ["employees.create", "Employee accounts can be created", "employees"],
  ["employees.update", "Employee records can be updated", "employees"],
  ["employees.suspend", "Employee accounts can be suspended", "employees"],
  ["employees.assign_roles", "Employee roles can be assigned", "employees"],
  ["departments.manage", "Departments can be managed", "departments"],
  ["roles.manage", "Roles and role permissions can be managed", "roles"],
  ["settings.manage", "System settings can be managed", "settings"],
  ["integrations.manage", "Email and external integrations can be managed", "integrations"],
  ["crm.view", "CRM records can be viewed", "crm"],
  ["crm.create", "CRM records can be created", "crm"],
  ["crm.update", "CRM records can be updated", "crm"],
  ["crm.assign", "CRM records can be assigned", "crm"],
  ["crm.convert", "CRM records can be converted", "crm"],
  ["customers.view", "Customers can be viewed", "customers"],
  ["customers.create", "Customers can be created", "customers"],
  ["customers.update", "Customers can be updated", "customers"],
  ["quotations.view", "Quotations can be viewed", "quotations"],
  ["quotations.create", "Quotations can be created", "quotations"],
  ["quotations.update_draft", "Draft quotations can be updated", "quotations"],
  ["quotations.submit", "Quotations can be submitted", "quotations"],
  ["quotations.approve", "Quotations can be approved", "quotations"],
  ["quotations.issue", "Quotations can be issued", "quotations"],
  ["quotations.revise", "Quotations can be revised", "quotations"],
  ["quotations.cancel", "Quotations can be cancelled", "quotations"],
  ["sales_orders.view", "Sales orders can be viewed", "sales_orders"],
  ["sales_orders.create", "Sales orders can be created", "sales_orders"],
  ["sales_orders.update", "Sales orders can be updated", "sales_orders"],
  ["catalogue.view", "Products and services can be viewed", "catalogue"],
  ["catalogue.manage", "Products and services can be managed", "catalogue"],
  ["projects.view", "Projects can be viewed", "projects"],
  ["projects.create", "Projects can be created", "projects"],
  ["projects.update", "Projects can be updated", "projects"],
  ["projects.assign_members", "Project members can be assigned", "projects"],
  ["projects.manage_budget", "Project budgets can be managed", "projects"],
  ["projects.complete", "Projects can be completed", "projects"],
  ["projects.close", "Projects can be closed", "projects"],
  ["tasks.view", "Tasks can be viewed", "tasks"],
  ["tasks.create", "Tasks can be created", "tasks"],
  ["tasks.assign", "Tasks can be assigned", "tasks"],
  ["tasks.update_own", "Assigned tasks can be updated", "tasks"],
  ["tasks.update_all", "All tasks can be updated", "tasks"],
  ["tasks.review", "Tasks can be reviewed", "tasks"],
  ["material_requests.create", "Material requests can be created", "material_requests"],
  ["material_requests.view_own", "Own material requests can be viewed", "material_requests"],
  ["material_requests.view_all", "All material requests can be viewed", "material_requests"],
  ["material_requests.approve", "Material requests can be approved", "material_requests"],
  ["material_requests.process", "Material requests can be processed", "material_requests"],
  ["procurement.view", "Procurement records can be viewed", "procurement"],
  ["procurement.create", "Procurement records can be created", "procurement"],
  ["procurement.approve", "Procurement records can be approved", "procurement"],
  ["procurement.receive", "Goods can be received", "procurement"],
  ["vendors.view", "Vendors can be viewed", "vendors"],
  ["vendors.manage", "Vendors can be managed", "vendors"],
  ["inventory.view", "Inventory can be viewed", "inventory"],
  ["inventory.receive", "Inventory can be received", "inventory"],
  ["inventory.issue", "Inventory can be issued", "inventory"],
  ["inventory.adjust", "Inventory can be adjusted", "inventory"],
  ["inventory.manage", "Inventory can be managed", "inventory"],
  ["invoices.view", "Invoices can be viewed", "finance"],
  ["invoices.create", "Invoices can be created", "finance"],
  ["invoices.approve", "Invoices can be approved", "finance"],
  ["invoices.issue", "Invoices can be issued", "finance"],
  ["invoices.cancel", "Invoices can be cancelled", "finance"],
  ["payments.view", "Payments can be viewed", "finance"],
  ["payments.record", "Payments can be recorded", "finance"],
  ["payments.reverse", "Payments can be reversed", "finance"],
  ["receipts.view", "Receipts can be viewed", "finance"],
  ["expenses.create", "Expenses can be created", "finance"],
  ["expenses.view", "Expenses can be viewed", "finance"],
  ["expenses.approve", "Expenses can be approved", "finance"],
  ["vendor_bills.view", "Vendor bills can be viewed", "finance"],
  ["vendor_bills.manage", "Vendor bills can be managed", "finance"],
  ["accounts.manage", "Accounts and ledger configuration can be managed", "finance"],
  ["documents.view", "Documents can be viewed", "documents"],
  ["documents.upload", "Documents can be uploaded", "documents"],
  ["documents.approve", "Documents can be approved", "documents"],
  ["documents.archive", "Documents can be archived", "documents"],
  ["documents.view_restricted", "Restricted documents can be viewed", "documents"],
  ["logistics.view", "Logistics records can be viewed", "logistics"],
  ["logistics.manage", "Logistics records can be managed", "logistics"],
  ["customer_support.view", "Customer support tickets can be viewed", "customer_support"],
  ["customer_support.manage", "Customer support tickets can be managed", "customer_support"],
  ["reports.sales", "Sales reports can be viewed", "reports"],
  ["reports.operations", "Operations reports can be viewed", "reports"],
  ["reports.executive", "Executive reports can be viewed", "reports"],
  ["reports.finance", "Finance reports can be viewed", "reports"],
  ["reports.export", "Reports can be exported", "reports"],
  ["administration.manage", "Administration settings can be managed", "administration"],
  ["audit.view", "Audit logs can be viewed", "audit"],
] as const;

const documentCategories = [
  "Quotations",
  "Invoices",
  "Receipts",
  "Purchase orders",
  "Material requests",
  "Contracts",
  "Drawings",
  "Technical reports",
  "Site reports",
  "Project photographs",
  "Datasheets",
  "Handover documents",
  "Employee documents",
  "Policies",
  "Other",
];

const numberSequences = [
  ["employee", "CESL/EMP"],
  ["lead", "CESL/LED"],
  ["opportunity", "CESL/OPP"],
  ["quotation", "CESL/QTN"],
  ["sales_order", "CESL/SO"],
  ["project", "CESL/PRJ"],
  ["task", "CESL/TSK"],
  ["material_request", "CESL/MR"],
  ["purchase_order", "CESL/PO"],
  ["goods_received", "CESL/GRN"],
  ["stock_movement", "CESL/STM"],
  ["invoice", "CESL/INV"],
  ["payment", "CESL/PAY"],
  ["receipt", "CESL/RCP"],
  ["expense", "CESL/EXP"],
  ["vendor_bill", "CESL/VB"],
  ["document", "CESL/DOC"],
  ["delivery", "CESL/DLV"],
  ["support_ticket", "CESL/TKT"],
] as const;

async function main() {
  for (const name of departments) {
    await prisma.department.upsert({
      create: { name },
      update: { isActive: true },
      where: { name },
    });
  }

  for (const name of roles) {
    await prisma.role.upsert({
      create: { name, isSystem: true },
      update: { isSystem: true },
      where: { name },
    });
  }

  for (const [code, description, module] of permissions) {
    await prisma.permission.upsert({
      create: { code, description, module },
      update: { description, module },
      where: { code },
    });
  }

  const systemAdministrator = await prisma.role.findUniqueOrThrow({
    where: { name: "System Administrator" },
  });
  const allPermissions = await prisma.permission.findMany();

  for (const permission of allPermissions) {
    await prisma.rolePermission.upsert({
      create: {
        roleId: systemAdministrator.id,
        permissionId: permission.id,
      },
      update: {},
      where: {
        roleId_permissionId: {
          roleId: systemAdministrator.id,
          permissionId: permission.id,
        },
      },
    });
  }

  for (const name of documentCategories) {
    await prisma.documentCategory.upsert({
      create: { name },
      update: {},
      where: { name },
    });
  }

  const year = new Date().getUTCFullYear();
  for (const [code, prefix] of numberSequences) {
    await prisma.numberSequence.upsert({
      create: {
        code,
        prefix,
        year,
        nextValue: 1,
      },
      update: {
        prefix,
      },
      where: { code },
    });
  }

  await prisma.systemSetting.upsert({
    create: {
      key: "application.profile",
      value: {
        name: "Clamps Ops",
        description: "Internal Business Operations Platform",
        company: "Clamps Engineering Solutions Ltd",
        currency: "NGN",
        timezone: "Africa/Lagos",
      },
    },
    update: {},
    where: { key: "application.profile" },
  });
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
