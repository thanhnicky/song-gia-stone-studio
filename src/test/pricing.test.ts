import { describe, expect, it } from "vitest";

import { estimateCost } from "@/lib/pricing";

describe("Công cụ tính chi phí", () => {
  it("tính theo đơn giá 400.000 đến 600.000 đ/m²", () => {
    expect(estimateCost(10, 5)).toEqual({ area: 50, min: 20_000_000, max: 30_000_000 });
  });

  it("không ước tính khi số đo trống hoặc âm", () => {
    expect(estimateCost(Number.NaN, 3)).toBeNull();
    expect(estimateCost(-2, 3)).toBeNull();
  });
});
