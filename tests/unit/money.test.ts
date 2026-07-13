import { describe, expect, it } from "vitest";
import { addMoney, applyPercentage, formatMoney, toMinorUnits } from "@/lib/money/money";

describe("money utilities", () => {
  it("converts decimal values to minor units", () => {
    expect(toMinorUnits("1250.75")).toBe(125075n);
  });

  it("adds values without floating point drift", () => {
    expect(addMoney("0.10", "0.20", "1.05")).toBe(135n);
  });

  it("calculates percentages in minor units", () => {
    expect(applyPercentage("1000.00", 7.5)).toBe(7500n);
  });

  it("formats naira amounts", () => {
    expect(formatMoney(125075n)).toBe("NGN 1,250.75");
  });
});
