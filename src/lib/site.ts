/** Thông tin doanh nghiệp dùng chung toàn site (NAP phải đồng nhất). */
export const SITE = {
  name: "songiada.com",
  businessName: "Nhà thầu thi công sơn giả đá chuyên nghiệp songiada.com",
  url: "https://songiada.com",
  phoneDisplay: "0939 99 66 87",
  phoneHref: "tel:+84939996687",
  phoneE164: "+84939996687",
  zaloHref: "https://zalo.me/0939996687",
  /** null = chưa có dữ liệu thật, không đưa vào schema. */
  address: "Hẻm 140 đường Tô Ký 6, xã Đông Thạnh, TP.HCM" as string | null,
  email: null as string | null,
  addressNote: "Hẻm 140 đường Tô Ký 6, xã Đông Thạnh, TP.HCM",
  hoursNote: "Thứ Hai đến Thứ Bảy, 8:00 đến 17:30",
  area: "TP.HCM và các tỉnh lân cận",
  mapSrc: `https://maps.google.com/maps?q=${encodeURIComponent("Hẻm 140 đường Tô Ký 6, xã Đông Thạnh, TP.HCM")}&hl=vi&z=15&output=embed`,
  updatedISO: "2024-12-25",
  updatedLabel: "25/12/2024",
} as const;

export const STATS = [
  { value: "5", unit: "năm", label: "làm nghề sơn giả đá" },
  { value: "10.000+", unit: "m²", label: "bề mặt đã thi công" },
  { value: "150+", unit: "", label: "công trình đã bàn giao" },
  { value: "3", unit: "năm", label: "bảo hành sau nghiệm thu" },
] as const;

export const NAV = [
  { to: "/", label: "Trang chủ" },
  { to: "/thi-cong-son-gia-da", label: "Sơn giả đá" },
  { to: "/dich-vu", label: "Dịch vụ" },
  { to: "/cong-trinh", label: "Công trình" },
  { to: "/bao-gia", label: "Báo giá" },
  { to: "/kien-thuc", label: "Kiến thức" },
  { to: "/gioi-thieu", label: "Giới thiệu" },
] as const;

export const SILO_LINKS = [
  { to: "/son-gia-da-hoa-cuong", label: "Sơn giả đá hoa cương (Granite)" },
  { to: "/son-gia-da-hat", label: "Sơn giả đá hạt" },
  { to: "/son-gia-da-cam-thach", label: "Sơn giả đá cẩm thạch (Marble)" },
  { to: "/son-gia-da-mat-tien", label: "Sơn giả đá mặt tiền" },
  { to: "/son-cot-gia-da", label: "Sơn cột giả đá" },
  { to: "/son-gia-da-biet-thu", label: "Sơn giả đá biệt thự" },
] as const;

export const ADDITIONAL_STONE_LINKS = [
  { to: "/son-gia-da-mat-tien", label: "Sơn giả đá mặt tiền" },
  { to: "/son-gia-da-biet-thu", label: "Sơn giả đá biệt thự" },
  { to: "/son-gia-da-cam-thach", label: "Sơn giả đá cẩm thạch" },
  { to: "/son-gia-da-hat", label: "Sơn giả đá hạt" },
  { to: "/son-gia-da-quan-cafe-showroom", label: "Quán cafe, showroom" },
  { to: "/son-gia-da-va-op-da-tu-nhien", label: "So với ốp đá tự nhiên" },
] as const;

export type SiloPath =
  (typeof SILO_LINKS)[number]["to"] | (typeof ADDITIONAL_STONE_LINKS)[number]["to"];
