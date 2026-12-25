import { describe, expect, it } from "vitest";

import { servicePrice, servicePriceLabel } from "@/lib/pricing";
import { serviceLd } from "@/lib/seo";

describe("Giá tham khảo theo loại sơn giả đá", () => {
  it("đá hạt từ 400.000 đến 480.000 đ/m²", () => {
    expect(servicePrice("/son-gia-da-hat")).toMatchObject({ min: 400_000, max: 480_000 });
    expect(servicePriceLabel("/son-gia-da-hat")).toBe("400.000 đến 480.000 đ/m²");
  });

  it("hoa cương từ 450.000 đến 550.000 đ/m²", () => {
    expect(servicePrice("/son-gia-da-hoa-cuong")).toMatchObject({ min: 450_000, max: 550_000 });
    expect(
      serviceLd("Hoa cương", "", "/son-gia-da-hoa-cuong").offers?.priceSpecification,
    ).toMatchObject({ minPrice: 450_000, maxPrice: 550_000, unitText: "m²" });
  });

  it("cẩm thạch từ 500.000 đến 600.000 đ/m²", () => {
    expect(servicePrice("/son-gia-da-cam-thach")).toMatchObject({ min: 500_000, max: 600_000 });
  });

  it("cột báo riêng, không công bố giá tường theo m²", () => {
    expect(servicePriceLabel("/son-cot-gia-da")).toBe("Báo giá theo mét dài hoặc trọn gói đầu cột");
    expect(serviceLd("Sơn cột giả đá", "", "/son-cot-gia-da")).not.toHaveProperty("offers");
  });
});
