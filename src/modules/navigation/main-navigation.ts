import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  FileArchive,
  FileText,
  HandCoins,
  LayoutDashboard,
  Mail,
  Package,
  Settings,
  ShoppingCart,
  Truck,
  Users,
  Wrench,
} from "lucide-react";
import type { ComponentType } from "react";

export type NavigationItem = {
  title: string;
  href: string;
  permission?: string;
};

export type NavigationGroup = {
  title: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
  permission?: string;
  items?: NavigationItem[];
};

export const mainNavigation: NavigationGroup[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Sales",
    icon: BriefcaseBusiness,
    permission: "crm.view",
    items: [
      { title: "Leads", href: "/sales/leads", permission: "crm.view" },
      { title: "Opportunities", href: "/sales/opportunities", permission: "crm.view" },
      { title: "Customers", href: "/sales/customers", permission: "customers.view" },
      { title: "Quotations", href: "/sales/quotations", permission: "quotations.view" },
      { title: "Sales Orders", href: "/sales/orders", permission: "sales_orders.view" },
      { title: "Products & Services", href: "/catalogue", permission: "catalogue.view" },
      { title: "Sales Activities", href: "/sales/activities", permission: "crm.view" },
    ],
  },
  {
    title: "Operations",
    icon: Wrench,
    permission: "projects.view",
    items: [
      { title: "Projects", href: "/operations/projects", permission: "projects.view" },
      { title: "Tasks", href: "/operations/tasks", permission: "tasks.view" },
      { title: "Material Requests", href: "/operations/material-requests", permission: "material_requests.create" },
      { title: "Procurement", href: "/operations/procurement", permission: "procurement.view" },
      { title: "Inventory", href: "/operations/inventory", permission: "inventory.view" },
      { title: "Logistics", href: "/operations/logistics", permission: "logistics.view" },
      { title: "Customer Support", href: "/operations/support", permission: "customer_support.view" },
    ],
  },
  {
    title: "Finance",
    icon: HandCoins,
    permission: "invoices.view",
    items: [
      { title: "Invoices", href: "/finance/invoices", permission: "invoices.view" },
      { title: "Payments", href: "/finance/payments", permission: "payments.view" },
      { title: "Receipts", href: "/finance/receipts", permission: "payments.view" },
      { title: "Expenses", href: "/finance/expenses", permission: "expenses.view" },
      { title: "Vendor Bills", href: "/finance/vendor-bills", permission: "vendor_bills.view" },
      { title: "Accounts", href: "/finance/accounts", permission: "reports.finance" },
      { title: "Finance Reports", href: "/finance/reports", permission: "reports.finance" },
    ],
  },
  {
    title: "Documents",
    href: "/documents",
    icon: FileArchive,
    permission: "documents.view",
  },
  {
    title: "Employees",
    href: "/employees",
    icon: Users,
    permission: "employees.view",
  },
  {
    title: "Reports",
    href: "/reports",
    icon: BarChart3,
    permission: "reports.executive",
  },
  {
    title: "Administration",
    icon: Settings,
    permission: "administration.manage",
    items: [
      { title: "Overview", href: "/administration", permission: "administration.manage" },
      { title: "Email Center", href: "/administration/email", permission: "integrations.manage" },
    ],
  },
];

export const moduleIcons = {
  customers: Building2,
  documents: FileText,
  inventory: Package,
  logistics: Truck,
  mail: Mail,
  tasks: ClipboardList,
  sales: ShoppingCart,
};
