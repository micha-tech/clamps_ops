export type PermissionCode =
  | "employees.view"
  | "employees.create"
  | "employees.update"
  | "employees.suspend"
  | "employees.assign_roles"
  | "departments.manage"
  | "roles.manage"
  | "settings.manage"
  | "crm.view"
  | "crm.create"
  | "crm.update"
  | "crm.assign"
  | "crm.convert"
  | "customers.view"
  | "customers.create"
  | "customers.update"
  | "quotations.view"
  | "quotations.create"
  | "quotations.update_draft"
  | "quotations.submit"
  | "quotations.approve"
  | "quotations.issue"
  | "quotations.revise"
  | "quotations.cancel"
  | "sales_orders.view"
  | "sales_orders.create"
  | "sales_orders.update"
  | "catalogue.view"
  | "catalogue.manage"
  | "projects.view"
  | "projects.create"
  | "projects.update"
  | "projects.assign_members"
  | "projects.manage_budget"
  | "projects.complete"
  | "projects.close"
  | "tasks.view"
  | "tasks.create"
  | "tasks.assign"
  | "tasks.update_own"
  | "tasks.update_all"
  | "tasks.review"
  | "material_requests.create"
  | "material_requests.view_own"
  | "material_requests.view_all"
  | "material_requests.approve"
  | "material_requests.process"
  | "procurement.view"
  | "procurement.create"
  | "procurement.approve"
  | "procurement.receive"
  | "vendors.view"
  | "vendors.manage"
  | "inventory.view"
  | "inventory.receive"
  | "inventory.issue"
  | "inventory.adjust"
  | "inventory.manage"
  | "invoices.view"
  | "invoices.create"
  | "invoices.approve"
  | "invoices.issue"
  | "invoices.cancel"
  | "payments.view"
  | "payments.record"
  | "payments.reverse"
  | "receipts.view"
  | "expenses.create"
  | "expenses.view"
  | "expenses.approve"
  | "documents.view"
  | "documents.upload"
  | "documents.approve"
  | "documents.archive"
  | "documents.view_restricted"
  | "logistics.view"
  | "logistics.manage"
  | "customer_support.view"
  | "customer_support.manage"
  | "vendor_bills.view"
  | "vendor_bills.manage"
  | "accounts.manage"
  | "reports.sales"
  | "reports.operations"
  | "reports.executive"
  | "reports.finance"
  | "reports.export"
  | "administration.manage"
  | "integrations.manage"
  | "audit.view";

export type PermissionScope = "own" | "assigned" | "department" | "project" | "all";

export type Principal = {
  employeeId: string;
  accountState:
    | "INVITED"
    | "ACTIVE"
    | "SUSPENDED"
    | "LOCKED"
    | "DEACTIVATED"
    | "PASSWORD_RESET_REQUIRED";
  permissions: PermissionCode[];
  scopes: PermissionScope[];
};

export function assertPermission(
  principal: Principal | null,
  permission: PermissionCode,
) {
  if (!principal || !principal.permissions.includes(permission)) {
    throw new Error("You do not have permission to perform this action.");
  }
}

export function canAccessScope(principal: Principal, scope: PermissionScope) {
  return principal.scopes.includes(scope) || principal.scopes.includes("all");
}
