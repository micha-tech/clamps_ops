import "server-only";

import { redirect } from "next/navigation";
import { prisma } from "@/server/database/prisma";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { PermissionCode } from "@/server/permissions/permissions";

const activeAccountStatuses = new Set(["ACTIVE", "PASSWORD_RESET_REQUIRED"]);
const activeEmploymentStatuses = new Set(["ACTIVE", "ON_LEAVE"]);

export async function getAuthenticatedEmployee() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return prisma.employee.findUnique({
    where: { authUserId: user.id },
    include: {
      roles: {
        include: {
          role: {
            include: {
              permissions: {
                include: {
                  permission: true,
                },
              },
            },
          },
        },
      },
    },
  });
}

export async function requireAuthenticatedEmployee() {
  const employee = await getAuthenticatedEmployee();

  if (!employee) {
    redirect("/login");
  }

  return employee;
}

export async function requireActiveEmployee() {
  const employee = await requireAuthenticatedEmployee();

  if (
    !activeAccountStatuses.has(employee.accountStatus) ||
    !activeEmploymentStatuses.has(employee.employmentStatus)
  ) {
    redirect("/login?error=inactive");
  }

  if (employee.mustChangePassword) {
    redirect("/change-temporary-password");
  }

  return employee;
}

export async function requirePermission(permission: PermissionCode) {
  const employee = await requireActiveEmployee();
  const permissions = new Set(
    employee.roles.flatMap((userRole) =>
      userRole.role.permissions.map((rolePermission) => rolePermission.permission.code),
    ),
  );

  if (!permissions.has(permission)) {
    redirect("/app/dashboard?error=forbidden");
  }

  return employee;
}

export async function requireAnyPermission(permissions: PermissionCode[]) {
  const employee = await requireActiveEmployee();
  const employeePermissions = new Set(
    employee.roles.flatMap((userRole) =>
      userRole.role.permissions.map((rolePermission) => rolePermission.permission.code),
    ),
  );

  if (!permissions.some((permission) => employeePermissions.has(permission))) {
    redirect("/app/dashboard?error=forbidden");
  }

  return employee;
}
