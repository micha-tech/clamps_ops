"use server";

import { logger } from "@/lib/logging/logger";

export async function healthCheck() {
  logger.info("Health check requested");
  return {
    name: "Clamps Ops",
    status: "ok",
    checkedAt: new Date().toISOString(),
  };
}
