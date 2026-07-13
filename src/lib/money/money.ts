export type MoneyInput = string | number | bigint;

const MONEY_SCALE = 100n;

export function toMinorUnits(value: MoneyInput): bigint {
  const normalized = String(value).trim();
  if (!/^-?\d+(\.\d{1,2})?$/.test(normalized)) {
    throw new Error("Money values must use at most two decimal places.");
  }

  const sign = normalized.startsWith("-") ? -1n : 1n;
  const unsigned = normalized.replace("-", "");
  const [major, minor = ""] = unsigned.split(".");
  return sign * (BigInt(major) * MONEY_SCALE + BigInt(minor.padEnd(2, "0")));
}

export function addMoney(...values: MoneyInput[]): bigint {
  return values.reduce<bigint>((sum, value) => sum + toMinorUnits(value), 0n);
}

export function applyPercentage(value: MoneyInput, percentage: number): bigint {
  if (!Number.isFinite(percentage)) {
    throw new Error("Percentage must be finite.");
  }

  return (toMinorUnits(value) * BigInt(Math.round(percentage * 100))) / 10000n;
}

export function formatMoney(value: bigint, currency = "NGN"): string {
  const sign = value < 0n ? "-" : "";
  const absolute = value < 0n ? -value : value;
  const major = absolute / MONEY_SCALE;
  const minor = absolute % MONEY_SCALE;
  return `${currency} ${sign}${major.toLocaleString("en-NG")}.${minor
    .toString()
    .padStart(2, "0")}`;
}
