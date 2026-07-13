import { randomBytes } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { createClient } from "@supabase/supabase-js";

function loadLocalEnv() {
  for (const file of [".env.local", ".env"]) {
    if (!existsSync(file)) {
      continue;
    }

    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      if (!/^[A-Z0-9_]+=/.test(line)) {
        continue;
      }

      const [name, ...valueParts] = line.split("=");
      const value = valueParts.join("=").trim().replace(/^"|"$/g, "");
      process.env[name] ??= value;
    }
  }
}

function generateTemporaryPassword() {
  return `${randomBytes(18).toString("base64url")}aA1!`;
}

async function promptForAdmin() {
  const envAdmin = {
    firstName: process.env.ADMIN_FIRST_NAME?.trim() ?? "",
    lastName: process.env.ADMIN_LAST_NAME?.trim() ?? "",
    email: process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "",
  };

  if (envAdmin.firstName && envAdmin.lastName && envAdmin.email) {
    return envAdmin;
  }

  if (process.env.CI || process.env.ADMIN_NON_INTERACTIVE === "true") {
    throw new Error(
      "ADMIN_FIRST_NAME, ADMIN_LAST_NAME, and ADMIN_EMAIL are required for non-interactive admin creation.",
    );
  }

  const rl = createInterface({ input, output });
  try {
    const firstName = await rl.question("First name: ");
    const lastName = await rl.question("Last name: ");
    const email = await rl.question("Work email: ");
    return {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
    };
  } finally {
    rl.close();
  }
}

async function main() {
  loadLocalEnv();
  const { prisma } = await import("../src/server/database/prisma");

  if (process.argv.includes("--check")) {
    await prisma.department.count();
    console.log("Admin creation prerequisites are valid.");
    return;
  }

  const admin = await promptForAdmin();
  if (!admin.firstName || !admin.lastName || !admin.email) {
    throw new Error("First name, last name, and work email are required.");
  }

  const providedPassword = process.env.ADMIN_PASSWORD;
  const password = providedPassword || generateTemporaryPassword();
  const mustChangePassword =
    process.env.ADMIN_MUST_CHANGE_PASSWORD === "true" || !providedPassword;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !secretKey) {
    throw new Error("Supabase URL and secret key are required.");
  }

  const supabase = createClient(supabaseUrl, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data, error } = await supabase.auth.admin.createUser({
    email: admin.email,
    password,
    email_confirm: true,
  });

  if (error || !data.user) {
    throw new Error(error?.message || "Unable to create Supabase Auth user.");
  }

  try {
    await prisma.$transaction(async (tx) => {
      const management = await tx.department.upsert({
        create: { name: "Management" },
        update: {},
        where: { name: "Management" },
      });

      const role = await tx.role.upsert({
        create: { name: "System Administrator", isSystem: true },
        update: { isSystem: true },
        where: { name: "System Administrator" },
      });

      const employee = await tx.employee.create({
        data: {
          authUserId: data.user.id,
          employeeNumber: `CESL-ADMIN-${Date.now()}`,
          firstName: admin.firstName,
          lastName: admin.lastName,
          workEmail: admin.email,
          departmentId: management.id,
          accountStatus: mustChangePassword
            ? "PASSWORD_RESET_REQUIRED"
            : "ACTIVE",
          mustChangePassword,
          roles: {
            create: {
              roleId: role.id,
              scope: "ALL",
            },
          },
        },
      });

      await tx.auditLog.create({
        data: {
          action: "CREATE",
          module: "administration",
          recordType: "Employee",
          recordId: employee.id,
          next: {
            authUserId: data.user.id,
            role: "System Administrator",
          },
        },
      });
    });
  } catch (databaseError) {
    await supabase.auth.admin.deleteUser(data.user.id, false);
    throw databaseError;
  }

  console.log("System administrator created.");
  if (providedPassword) {
    console.log("Password was supplied through ADMIN_PASSWORD and was not printed.");
  } else {
    console.log(`Temporary password: ${password}`);
    console.log("Require the administrator to change this password immediately.");
  }
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  })
  .finally(async () => {
    const { prisma } = await import("../src/server/database/prisma");
    await prisma.$disconnect();
  });
