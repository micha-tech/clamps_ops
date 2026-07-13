"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAnyPermission } from "@/server/auth/employee-auth";
import { prisma } from "@/server/database/prisma";

const optionalText = z
  .string()
  .trim()
  .transform((value) => (value.length > 0 ? value : undefined))
  .optional();

const optionalEmail = z
  .string()
  .trim()
  .transform((value) => (value.length > 0 ? value.toLowerCase() : undefined))
  .pipe(z.string().email().optional());

const optionalDate = z
  .string()
  .trim()
  .transform((value) => (value.length > 0 ? new Date(`${value}T00:00:00`) : undefined))
  .pipe(z.date().optional());

const optionalDecimal = z
  .string()
  .trim()
  .transform((value) => (value.length > 0 ? Number(value) : undefined))
  .pipe(z.number().finite().nonnegative().optional());

const decimalWithDefault = z
  .string()
  .trim()
  .transform((value) => (value.length > 0 ? Number(value) : 0))
  .pipe(z.number().finite().nonnegative());

async function nextBusinessNumber(code: string) {
  const now = new Date();
  const year = now.getUTCFullYear();

  return prisma.$transaction(async (tx) => {
    let sequence = await tx.numberSequence.findUnique({ where: { code } });

    if (!sequence) {
      sequence = await tx.numberSequence.create({
        data: {
          code,
          nextValue: 1,
          prefix: `CESL/${code.toUpperCase()}`,
          year,
        },
      });
    }

    await tx.numberSequence.update({
      data: {
        nextValue: { increment: 1 },
      },
      where: {
        code,
      },
    });

    return `${sequence.prefix}/${year}/${String(sequence.nextValue).padStart(5, "0")}`;
  });
}

function firstIssue(error: z.ZodError) {
  return error.issues[0]?.message ?? "Please check the form and try again.";
}

async function writeAudit({
  action = "CREATE",
  employeeId,
  module,
  recordId,
  recordType,
}: {
  action?: "APPROVE" | "CREATE" | "REJECT" | "UPDATE";
  employeeId?: string;
  module: string;
  recordId: string;
  recordType: string;
}) {
  await prisma.auditLog.create({
    data: {
      action,
      employeeId,
      module,
      recordId,
      recordType,
    },
  });
}

function redirectWithError(path: string, error: string): never {
  redirect(`${path}?error=${encodeURIComponent(error)}`);
}

const leadSchema = z.object({
  companyName: z.string().trim().min(1, "Company name is required."),
  contactName: optionalText,
  email: optionalEmail,
  estimatedValue: optionalDecimal,
  phone: optionalText,
  requirement: optionalText,
  source: optionalText,
});

export async function createLeadAction(formData: FormData) {
  const employee = await requireAnyPermission(["crm.create", "administration.manage"]);
  const parsed = leadSchema.safeParse({
    companyName: formData.get("companyName"),
    contactName: formData.get("contactName"),
    email: formData.get("email"),
    estimatedValue: formData.get("estimatedValue"),
    phone: formData.get("phone"),
    requirement: formData.get("requirement"),
    source: formData.get("source"),
  });

  if (!parsed.success) {
    redirectWithError("/sales/leads", firstIssue(parsed.error));
  }

  const lead = await prisma.lead.create({
    data: {
      ...parsed.data,
      estimatedValue:
        parsed.data.estimatedValue === undefined
          ? undefined
          : new Prisma.Decimal(parsed.data.estimatedValue),
      leadNumber: await nextBusinessNumber("lead"),
      ownerId: employee.id,
    },
  });
  await writeAudit({
    employeeId: employee.id,
    module: "sales",
    recordId: lead.id,
    recordType: "Lead",
  });

  revalidatePath("/sales/leads");
  redirect("/sales/leads?created=lead");
}

const customerSchema = z.object({
  address: optionalText,
  email: optionalEmail,
  industry: optionalText,
  name: z.string().trim().min(1, "Customer name is required."),
  phone: optionalText,
  type: optionalText,
});

export async function createCustomerAction(formData: FormData) {
  const employee = await requireAnyPermission([
    "customers.create",
    "administration.manage",
  ]);
  const parsed = customerSchema.safeParse({
    address: formData.get("address"),
    email: formData.get("email"),
    industry: formData.get("industry"),
    name: formData.get("name"),
    phone: formData.get("phone"),
    type: formData.get("type"),
  });

  if (!parsed.success) {
    redirectWithError("/sales/customers", firstIssue(parsed.error));
  }

  const customer = await prisma.customer.create({
    data: {
      ...parsed.data,
      customerNumber: await nextBusinessNumber("customer"),
    },
  });
  await writeAudit({
    employeeId: employee.id,
    module: "sales",
    recordId: customer.id,
    recordType: "Customer",
  });

  revalidatePath("/sales/customers");
  redirect("/sales/customers?created=customer");
}

const commercialDocumentSchema = z.object({
  customerId: z.string().trim().min(1, "Select a customer."),
  description: z.string().trim().min(1, "Line description is required."),
  discount: decimalWithDefault,
  dueDate: optionalDate,
  issueDate: optionalDate,
  quantity: z
    .string()
    .trim()
    .transform((value) => (value.length > 0 ? Number(value) : 1))
    .pipe(z.number().finite().positive("Quantity must be greater than zero.")),
  tax: decimalWithDefault,
  unitPrice: decimalWithDefault,
  validUntil: optionalDate,
});

export async function createQuotationAction(formData: FormData) {
  const employee = await requireAnyPermission([
    "quotations.create",
    "administration.manage",
  ]);
  const parsed = commercialDocumentSchema.safeParse({
    customerId: formData.get("customerId"),
    description: formData.get("description"),
    discount: formData.get("discount"),
    issueDate: formData.get("issueDate"),
    quantity: formData.get("quantity"),
    tax: formData.get("tax"),
    unitPrice: formData.get("unitPrice"),
    validUntil: formData.get("validUntil"),
  });

  if (!parsed.success) {
    redirectWithError("/sales/quotations", firstIssue(parsed.error));
  }

  const lineTotal = parsed.data.quantity * parsed.data.unitPrice;
  const total = Math.max(0, lineTotal - parsed.data.discount + parsed.data.tax);
  const quotation = await prisma.quotation.create({
    data: {
      customerId: parsed.data.customerId,
      discount: new Prisma.Decimal(parsed.data.discount),
      issueDate: parsed.data.issueDate,
      items: {
        create: {
          description: parsed.data.description,
          quantity: new Prisma.Decimal(parsed.data.quantity),
          total: new Prisma.Decimal(lineTotal),
          unitPrice: new Prisma.Decimal(parsed.data.unitPrice),
        },
      },
      quotationNumber: await nextBusinessNumber("quotation"),
      subtotal: new Prisma.Decimal(lineTotal),
      tax: new Prisma.Decimal(parsed.data.tax),
      total: new Prisma.Decimal(total),
      validUntil: parsed.data.validUntil,
    },
  });
  await writeAudit({
    employeeId: employee.id,
    module: "sales",
    recordId: quotation.id,
    recordType: "Quotation",
  });

  revalidatePath("/sales/quotations");
  redirect("/sales/quotations?created=quotation");
}

export async function createInvoiceAction(formData: FormData) {
  const employee = await requireAnyPermission([
    "invoices.create",
    "administration.manage",
  ]);
  const parsed = commercialDocumentSchema.safeParse({
    customerId: formData.get("customerId"),
    description: formData.get("description"),
    discount: formData.get("discount"),
    dueDate: formData.get("dueDate"),
    issueDate: formData.get("issueDate"),
    quantity: formData.get("quantity"),
    tax: formData.get("tax"),
    unitPrice: formData.get("unitPrice"),
  });

  if (!parsed.success) {
    redirectWithError("/finance/invoices", firstIssue(parsed.error));
  }

  const lineTotal = parsed.data.quantity * parsed.data.unitPrice;
  const total = Math.max(0, lineTotal - parsed.data.discount + parsed.data.tax);
  const invoice = await prisma.invoice.create({
    data: {
      balance: new Prisma.Decimal(total),
      customerId: parsed.data.customerId,
      discount: new Prisma.Decimal(parsed.data.discount),
      dueDate: parsed.data.dueDate,
      invoiceNumber: await nextBusinessNumber("invoice"),
      issueDate: parsed.data.issueDate,
      items: {
        create: {
          description: parsed.data.description,
          quantity: new Prisma.Decimal(parsed.data.quantity),
          total: new Prisma.Decimal(lineTotal),
          unitPrice: new Prisma.Decimal(parsed.data.unitPrice),
        },
      },
      subtotal: new Prisma.Decimal(lineTotal),
      tax: new Prisma.Decimal(parsed.data.tax),
      total: new Prisma.Decimal(total),
    },
  });
  await writeAudit({
    employeeId: employee.id,
    module: "finance",
    recordId: invoice.id,
    recordType: "Invoice",
  });

  revalidatePath("/finance/invoices");
  redirect("/finance/invoices?created=invoice");
}

const employeeSchema = z.object({
  departmentId: optionalText,
  firstName: z.string().trim().min(1, "First name is required."),
  lastName: z.string().trim().min(1, "Last name is required."),
  phoneNumber: optionalText,
  roleId: optionalText,
  workEmail: z.string().trim().email("Enter a valid work email.").toLowerCase(),
});

export async function createEmployeeAction(formData: FormData) {
  const admin = await requireAnyPermission([
    "employees.create",
    "administration.manage",
  ]);
  const parsed = employeeSchema.safeParse({
    departmentId: formData.get("departmentId"),
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    phoneNumber: formData.get("phoneNumber"),
    roleId: formData.get("roleId"),
    workEmail: formData.get("workEmail"),
  });

  if (!parsed.success) {
    redirectWithError("/employees", firstIssue(parsed.error));
  }

  const employee = await prisma.employee.create({
    data: {
      accountStatus: "INVITED",
      departmentId: parsed.data.departmentId,
      employeeNumber: await nextBusinessNumber("employee"),
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      phoneNumber: parsed.data.phoneNumber,
      roles: parsed.data.roleId
        ? {
            create: {
              roleId: parsed.data.roleId,
              scope: "OWN",
            },
          }
        : undefined,
      workEmail: parsed.data.workEmail,
    },
  });
  await writeAudit({
    employeeId: admin.id,
    module: "employees",
    recordId: employee.id,
    recordType: "Employee",
  });

  revalidatePath("/employees");
  redirect("/employees?created=employee");
}

const departmentSchema = z.object({
  name: z.string().trim().min(1, "Department name is required."),
});

export async function createDepartmentAction(formData: FormData) {
  const employee = await requireAnyPermission(["administration.manage"]);
  const parsed = departmentSchema.safeParse({ name: formData.get("name") });

  if (!parsed.success) {
    redirectWithError("/administration", firstIssue(parsed.error));
  }

  const department = await prisma.department.create({
    data: { name: parsed.data.name },
  });
  await writeAudit({
    employeeId: employee.id,
    module: "administration",
    recordId: department.id,
    recordType: "Department",
  });

  revalidatePath("/administration");
  redirect("/administration?created=department");
}

const roleSchema = z.object({
  description: optionalText,
  name: z.string().trim().min(1, "Role name is required."),
});

export async function createRoleAction(formData: FormData) {
  const employee = await requireAnyPermission(["administration.manage"]);
  const parsed = roleSchema.safeParse({
    description: formData.get("description"),
    name: formData.get("name"),
  });

  if (!parsed.success) {
    redirectWithError("/administration", firstIssue(parsed.error));
  }

  const role = await prisma.role.create({
    data: {
      description: parsed.data.description,
      name: parsed.data.name,
    },
  });
  await writeAudit({
    employeeId: employee.id,
    module: "administration",
    recordId: role.id,
    recordType: "Role",
  });

  revalidatePath("/administration");
  redirect("/administration?created=role");
}

const assignRoleSchema = z.object({
  employeeId: z.string().trim().min(1, "Select an employee."),
  roleId: z.string().trim().min(1, "Select a role."),
  scope: z.enum(["OWN", "ASSIGNED", "DEPARTMENT", "PROJECT", "ALL"]),
});

export async function assignEmployeeRoleAction(formData: FormData) {
  const admin = await requireAnyPermission(["administration.manage"]);
  const parsed = assignRoleSchema.safeParse({
    employeeId: formData.get("employeeId"),
    roleId: formData.get("roleId"),
    scope: formData.get("scope") || "OWN",
  });

  if (!parsed.success) {
    redirectWithError("/administration", firstIssue(parsed.error));
  }

  await prisma.userRole.upsert({
    create: {
      employeeId: parsed.data.employeeId,
      roleId: parsed.data.roleId,
      scope: parsed.data.scope,
    },
    update: {
      scope: parsed.data.scope,
    },
    where: {
      employeeId_roleId: {
        employeeId: parsed.data.employeeId,
        roleId: parsed.data.roleId,
      },
    },
  });
  await writeAudit({
    action: "UPDATE",
    employeeId: admin.id,
    module: "administration",
    recordId: parsed.data.employeeId,
    recordType: "UserRole",
  });

  revalidatePath("/administration");
  revalidatePath("/employees");
  redirect("/administration?created=role-assignment");
}

const rolePermissionSchema = z.object({
  intent: z.enum(["grant", "revoke"]),
  permissionId: z.string().trim().min(1, "Select a permission."),
  roleId: z.string().trim().min(1, "Select a role."),
});

export async function updateRolePermissionAction(formData: FormData) {
  const admin = await requireAnyPermission(["administration.manage"]);
  const parsed = rolePermissionSchema.safeParse({
    intent: formData.get("intent"),
    permissionId: formData.get("permissionId"),
    roleId: formData.get("roleId"),
  });

  if (!parsed.success) {
    redirectWithError("/administration", firstIssue(parsed.error));
  }

  if (parsed.data.intent === "grant") {
    await prisma.rolePermission.upsert({
      create: {
        permissionId: parsed.data.permissionId,
        roleId: parsed.data.roleId,
      },
      update: {},
      where: {
        roleId_permissionId: {
          permissionId: parsed.data.permissionId,
          roleId: parsed.data.roleId,
        },
      },
    });
  } else {
    await prisma.rolePermission.deleteMany({
      where: {
        permissionId: parsed.data.permissionId,
        roleId: parsed.data.roleId,
      },
    });
  }

  await writeAudit({
    action: "UPDATE",
    employeeId: admin.id,
    module: "administration",
    recordId: parsed.data.roleId,
    recordType: "RolePermission",
  });

  revalidatePath("/administration");
  redirect("/administration?created=permission-change");
}

const decisionSchema = z.object({
  id: z.string().trim().min(1, "Missing record id."),
  intent: z.enum(["approve", "reject"]),
  notes: optionalText,
});

export async function decideQuotationAction(formData: FormData) {
  const admin = await requireAnyPermission([
    "administration.manage",
    "quotations.approve",
  ]);
  const parsed = decisionSchema.safeParse({
    id: formData.get("id"),
    intent: formData.get("intent"),
    notes: formData.get("notes"),
  });

  if (!parsed.success) {
    redirectWithError("/administration", firstIssue(parsed.error));
  }

  const approved = parsed.data.intent === "approve";
  await prisma.$transaction([
    prisma.quotation.update({
      data: { status: approved ? "Approved" : "Rejected" },
      where: { id: parsed.data.id },
    }),
    prisma.quotationApproval.create({
      data: {
        approverId: admin.id,
        decidedAt: new Date(),
        notes: parsed.data.notes,
        quotationId: parsed.data.id,
        status: approved ? "Approved" : "Rejected",
      },
    }),
  ]);
  await writeAudit({
    action: approved ? "APPROVE" : "REJECT",
    employeeId: admin.id,
    module: "sales",
    recordId: parsed.data.id,
    recordType: "Quotation",
  });

  revalidatePath("/administration");
  revalidatePath("/sales/quotations");
  redirect(`/administration?created=quotation-${parsed.data.intent}d`);
}

export async function decideMaterialRequestAction(formData: FormData) {
  const admin = await requireAnyPermission([
    "administration.manage",
    "material_requests.approve",
  ]);
  const parsed = decisionSchema.safeParse({
    id: formData.get("id"),
    intent: formData.get("intent"),
    notes: formData.get("notes"),
  });

  if (!parsed.success) {
    redirectWithError("/administration", firstIssue(parsed.error));
  }

  const approved = parsed.data.intent === "approve";
  await prisma.$transaction([
    prisma.materialRequest.update({
      data: { status: approved ? "Approved" : "Rejected" },
      where: { id: parsed.data.id },
    }),
    prisma.materialRequestApproval.create({
      data: {
        approverId: admin.id,
        decidedAt: new Date(),
        materialRequestId: parsed.data.id,
        notes: parsed.data.notes,
        status: approved ? "Approved" : "Rejected",
      },
    }),
  ]);
  await writeAudit({
    action: approved ? "APPROVE" : "REJECT",
    employeeId: admin.id,
    module: "operations",
    recordId: parsed.data.id,
    recordType: "MaterialRequest",
  });

  revalidatePath("/administration");
  revalidatePath("/operations/material-requests");
  redirect(`/administration?created=material-request-${parsed.data.intent}d`);
}

export async function decideInvoiceAction(formData: FormData) {
  const admin = await requireAnyPermission([
    "administration.manage",
    "invoices.approve",
  ]);
  const parsed = decisionSchema.safeParse({
    id: formData.get("id"),
    intent: formData.get("intent"),
    notes: formData.get("notes"),
  });

  if (!parsed.success) {
    redirectWithError("/administration", firstIssue(parsed.error));
  }

  const approved = parsed.data.intent === "approve";
  await prisma.invoice.update({
    data: { status: approved ? "Approved" : "Rejected" },
    where: { id: parsed.data.id },
  });
  await writeAudit({
    action: approved ? "APPROVE" : "REJECT",
    employeeId: admin.id,
    module: "finance",
    recordId: parsed.data.id,
    recordType: "Invoice",
  });

  revalidatePath("/administration");
  revalidatePath("/finance/invoices");
  redirect(`/administration?created=invoice-${parsed.data.intent}d`);
}
