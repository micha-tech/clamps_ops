export type PermissionCode =
  | "employees.view"
  | "employees.create"
  | "employees.update"
  | "employees.suspend"
  | "employees.assign_roles"
  | "crm.view"
  | "crm.create"
  | "crm.update"
  | "customers.view"
  | "customers.create"
  | "customers.update"
  | "quotations.view"
  | "quotations.create"
  | "quotations.submit"
  | "quotations.approve"
  | "projects.view"
  | "tasks.view"
  | "tasks.update_own"
  | "material_requests.create"
  | "material_requests.view_all"
  | "procurement.view"
  | "inventory.view"
  | "invoices.view"
  | "payments.view"
  | "expenses.view"
  | "documents.view"
  | "reports.executive"
  | "reports.finance"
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
