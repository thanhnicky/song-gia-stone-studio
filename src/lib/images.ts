/**
 * Ảnh minh họa (demo). Khi có ảnh công trình thật, thay ảnh gốc trong public/images tương ứng.
 */
const ctBietThuTruoc = "/images/ct-biet-thu-truoc.webp";
const ctBietThu = "/images/ct-biet-thu.webp";
const ctCafe = "/images/ct-cafe.webp";
const ctCong = "/images/ct-cong.webp";
const ctNhaPho = "/images/ct-nha-pho.webp";
const ctSanh = "/images/ct-sanh.webp";
const ctShowroom = "/images/ct-showroom.webp";
const heroMobile = "/images/hero-mobile.webp";
const hero = "/images/hero.webp";
const mauCamThach = "/images/mau-cam-thach.webp";
const mauDaHat = "/images/mau-da-hat.webp";
const mauGranite = "/images/mau-granite.webp";
const mauTerrazzo = "/images/mau-terrazzo.webp";
const soSanh = "/images/so-sanh.webp";
const thoThiCong = "/images/tho-thi-cong.webp";

export type Img = { src: string; alt: string; w: number; h: number };

const img = (src: string, alt: string, w: number, h: number): Img => ({
  src,
  alt,
  w,
  h,
});

export const IMG = {
  hero: img(hero, "Mặt tiền biệt thự sơn giả đá màu be xám, chỉ joint giả đá khối", 1920, 1080),
  heroMobile: img(
    heroMobile,
    "Biệt thự nhiều tầng hoàn thiện sơn giả đá trong nắng chiều",
    828,
    1242,
  ),
  tho: img(thoThiCong, "Thợ đeo mặt nạ phun sơn giả đá hạt lên tường ngoài trời", 900, 1350),
  mauDaHat: img(mauDaHat, "Mẫu sơn giả đá hạt màu cát, thấy rõ hạt thạch anh nổi", 720, 720),
  mauCamThach: img(mauCamThach, "Mẫu vân đá cẩm thạch trắng kem, đường vân xám và đồng", 720, 720),
  mauGranite: img(mauGranite, "Mẫu sơn giả đá granite xám đốm mica đen", 720, 720),
  mauTerrazzo: img(
    mauTerrazzo,
    "Mẫu terrazzo nền trắng ngà, hạt đá màu gạch và xanh rêu",
    720,
    720,
  ),
  bietThu: img(ctBietThu, "Biệt thự hai tầng sơn giả đá hạt màu cát, kẻ joint đá khối", 1400, 933),
  bietThuTruoc: img(
    ctBietThuTruoc,
    "Cùng căn biệt thự trước khi sơn, tường vữa còn mảng bả",
    1400,
    933,
  ),
  nhaPho: img(ctNhaPho, "Mặt tiền nhà phố bốn tầng sơn giả granite xám nhạt", 900, 1350),
  cafe: img(ctCafe, "Quán cafe với mảng tường vân đá travertine ấm", 1400, 933),
  showroom: img(ctShowroom, "Showroom thời trang tường vân cẩm thạch màu kem", 1400, 933),
  sanh: img(ctSanh, "Sảnh thông tầng với mảng vân đá đối xứng vẽ tay", 900, 1350),
  cong: img(ctCong, "Trụ cổng và tường rào sơn giả đá hạt xám đậm", 1400, 933),
  soSanh: img(soSanh, "Đá sa thạch ốp thật bên trái và sơn giả đá bên phải cạnh nhau", 1400, 933),
} as const;
