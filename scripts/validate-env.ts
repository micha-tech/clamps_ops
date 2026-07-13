import { validateServerEnv } from "../src/lib/env";

try {
  validateServerEnv();
  console.log("Clamps Ops environment variables are valid.");
} catch (error) {
  console.error(
    error instanceof Error
      ? error.message
      : "Clamps Ops environment validation failed.",
  );
  process.exit(1);
}
