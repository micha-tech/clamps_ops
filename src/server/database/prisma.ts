import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "@prisma/client";
import { logger } from "@/lib/logging/logger";
import { getDatabaseSslConfig } from "@/server/database/ssl";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

const connectionString = process.env.DATABASE_URL;
const ssl = getDatabaseSslConfig();

if (!connectionString && process.env.NODE_ENV === "production") {
  throw new Error("DATABASE_URL is required for Clamps Ops production runtime.");
}

const adapter = connectionString
  ? new PrismaPg({
      connectionString,
      max: Number(process.env.PRISMA_POOL_MAX ?? 5),
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      ssl,
    })
  : undefined;

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    ...(adapter ? { adapter } : {}),
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  } satisfies Prisma.PrismaClientOptions);

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

if (!connectionString) {
  logger.warn("Prisma initialized without DATABASE_URL; database queries will fail.");
}
