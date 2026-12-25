/**
 * Ảnh minh họa (demo). Khi có ảnh công trình thật, thay file .asset.json tương ứng.
 */
import ctBietThuTruoc from "@/assets/ct-biet-thu-truoc.webp.asset.json";
import ctBietThu from "@/assets/ct-biet-thu.webp.asset.json";
import ctCafe from "@/assets/ct-cafe.webp.asset.json";
import ctCong from "@/assets/ct-cong.webp.asset.json";
import ctNhaPho from "@/assets/ct-nha-pho.webp.asset.json";
import ctSanh from "@/assets/ct-sanh.webp.asset.json";
import ctShowroom from "@/assets/ct-showroom.webp.asset.json";
import dvBeTong from "@/assets/dv-be-tong.webp.asset.json";
import dvHieuUng from "@/assets/dv-hieu-ung.webp.asset.json";
import heroMobile from "@/assets/hero-mobile.webp.asset.json";
import hero from "@/assets/hero.webp.asset.json";
import mauCamThach from "@/assets/mau-cam-thach.webp.asset.json";
import mauDaHat from "@/assets/mau-da-hat.webp.asset.json";
import mauGranite from "@/assets/mau-granite.webp.asset.json";
import mauTerrazzo from "@/assets/mau-terrazzo.webp.asset.json";
import soSanh from "@/assets/so-sanh.webp.asset.json";
import thoThiCong from "@/assets/tho-thi-cong.webp.asset.json";

export type Img = { src: string; alt: string; w: number; h: number };

const img = (asset: { url: string }, alt: string, w: number, h: number): Img => ({
  src: asset.url,
  alt,
  w,
  h,
});

export const IMG = {
  hero: img(hero, "Mặt tiền biệt thự sơn giả đá màu be xám, chỉ joint giả đá khối", 1920, 1080),
  heroMobile: img(heroMobile, "Biệt thự nhiều tầng hoàn thiện sơn giả đá trong nắng chiều", 828, 1242),
  tho: img(thoThiCong, "Thợ đeo mặt nạ phun sơn giả đá hạt lên tường ngoài trời", 900, 1350),
  mauDaHat: img(mauDaHat, "Mẫu sơn giả đá hạt màu cát, thấy rõ hạt thạch anh nổi", 720, 720),
  mauCamThach: img(mauCamThach, "Mẫu vân đá cẩm thạch trắng kem, đường vân xám và đồng", 720, 720),
  mauGranite: img(mauGranite, "Mẫu sơn giả đá granite xám đốm mica đen", 720, 720),
  mauTerrazzo: img(mauTerrazzo, "Mẫu terrazzo nền trắng ngà, hạt đá màu gạch và xanh rêu", 720, 720),
  bietThu: img(ctBietThu, "Biệt thự hai tầng sơn giả đá hạt màu cát, kẻ joint đá khối", 1400, 933),
  bietThuTruoc: img(ctBietThuTruoc, "Cùng căn biệt thự trước khi sơn, tường vữa còn mảng bả", 1400, 933),
  nhaPho: img(ctNhaPho, "Mặt tiền nhà phố bốn tầng sơn giả granite xám nhạt", 900, 1350),
  cafe: img(ctCafe, "Quán cafe với mảng tường vân đá travertine ấm", 1400, 933),
  showroom: img(ctShowroom, "Showroom thời trang tường vân cẩm thạch màu kem", 1400, 933),
  sanh: img(ctSanh, "Sảnh thông tầng với mảng vân đá đối xứng vẽ tay", 900, 1350),
  cong: img(ctCong, "Trụ cổng và tường rào sơn giả đá hạt xám đậm", 1400, 933),
  soSanh: img(soSanh, "Đá sa thạch ốp thật bên trái và sơn giả đá bên phải cạnh nhau", 1400, 933),
  beTong: img(dvBeTong, "Phòng khách tường sơn giả bê tông còn vết bay", 1400, 933),
  hieuUng: img(dvHieuUng, "Tường phòng ngủ sơn hiệu ứng tông đất nung", 900, 1125),
} as const;
