import { z } from "zod";

export const PROJECT_KINDS = [
  "Biệt thự",
  "Nhà phố",
  "Quán cafe, nhà hàng",
  "Showroom, cửa hàng",
  "Công trình khác",
] as const;

/** Số Việt Nam: 0xxxxxxxxx hoặc +84xxxxxxxxx, cho phép khoảng trắng, chấm, gạch nối. */
export const normalizePhone = (value: string) => value.replace(/[\s.\-()]/g, "");

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng ghi tên của bạn").max(80, "Tên quá dài"),
  phone: z
    .string()
    .trim()
    .max(20, "Số điện thoại quá dài")
    .refine((v) => /^(0|\+84)\d{9,10}$/.test(normalizePhone(v)), "Số điện thoại chưa đúng"),
  projectType: z.string().trim().min(1, "Chọn loại công trình").max(60),
  stoneType: z.string().trim().max(60).optional(),
  area: z.number().positive().max(1_000_000).optional(),
  message: z.string().trim().max(1000, "Nội dung tối đa 1000 ký tự").optional(),
  sourcePage: z.string().max(200).optional(),
  /** Ô bẫy bot, người thật để trống. */
  website: z.string().max(200).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
