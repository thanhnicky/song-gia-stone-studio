/** Đơn giá thi công do chủ doanh nghiệp cung cấp: 400.000 đến 600.000 đ/m². */
export const PRICE_PER_M2 = { min: 400_000, max: 600_000 } as const;

export const STONE_TYPES = ["Đá hạt", "Đá cẩm thạch (Marble)", "Đá hoa cương (Granite)"] as const;

/** Khoảng giá tham khảo do chủ website cung cấp theo loại. */
export const STONE_PRICES = [
  {
    name: "Sơn giả đá hạt",
    path: "/son-gia-da-hat",
    min: 400_000,
    max: 480_000,
    use: "Mặt tiền, tường rào, trụ cổng ngoài trời - Giá tiết kiệm nhất",
  },
  {
    name: "Sơn giả đá hoa cương (Granite)",
    path: "/son-gia-da-hoa-cuong",
    min: 450_000,
    max: 550_000,
    use: "Mặt tiền nhà phố, biệt thự, cột vuông/tròn - Độ chân thực cao",
  },
  {
    name: "Sơn giả đá cẩm thạch (Marble)",
    path: "/son-gia-da-cam-thach",
    min: 500_000,
    max: 600_000,
    use: "Sảnh, vách điểm nhấn, cột nội thất - Vân vẽ tay bookmatch",
  },
] as const;

export function servicePrice(path: string) {
  return STONE_PRICES.find((price) => price.path === path) ?? PRICE_PER_M2;
}

export function servicePriceLabel(path: string): string {
  if (path === "/son-cot-gia-da") return "Báo giá theo mét dài hoặc trọn gói đầu cột";
  const price = servicePrice(path);
  return `${new Intl.NumberFormat("vi-VN").format(price.min)} đến ${new Intl.NumberFormat("vi-VN").format(price.max)} đ/m²`;
}

export type Estimate = { area: number; min: number; max: number };

/** Ước tính chi phí từ kích thước mảng tường (mét). Trả về null nếu số đo không hợp lệ. */
export function estimateCost(length: number, height: number): Estimate | null {
  if (!Number.isFinite(length) || !Number.isFinite(height) || length <= 0 || height <= 0) {
    return null;
  }
  const area = Math.round(length * height * 100) / 100;
  return {
    area,
    min: Math.round(area * PRICE_PER_M2.min),
    max: Math.round(area * PRICE_PER_M2.max),
  };
}

export function formatVND(value: number): string {
  return `${new Intl.NumberFormat("vi-VN").format(value)} đ`;
}

export const PRICE_RANGE_LABEL = "400.000 đến 600.000 đ/m²";
