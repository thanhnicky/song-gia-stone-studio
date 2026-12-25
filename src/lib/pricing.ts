/** Đơn giá thi công do chủ doanh nghiệp cung cấp: 400.000 đến 600.000 đ/m². */
export const PRICE_PER_M2 = { min: 400_000, max: 600_000 } as const;

export const STONE_TYPES = ["Đá hạt", "Đá cẩm thạch", "Giả granite", "Terrazzo"] as const;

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
