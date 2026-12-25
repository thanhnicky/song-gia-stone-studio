import { IMG, type Img } from "@/lib/images";

export type ProjectType = "biet-thu" | "nha-pho" | "cafe-showroom";

export const PROJECT_TYPES: { value: ProjectType; label: string }[] = [
  { value: "biet-thu", label: "Biệt thự" },
  { value: "nha-pho", label: "Nhà phố" },
  { value: "cafe-showroom", label: "Cafe, showroom" },
];

export type Project = {
  slug: string;
  name: string;
  type: ProjectType;
  place: string;
  area: string;
  stone: string;
  duration: string;
  image: Img;
  before?: Img;
  solution: string;
};

/**
 * DỰ ÁN MINH HỌA. Thay bằng công trình thật (ảnh, địa điểm, diện tích, thời gian).
 */
export const PROJECTS: Project[] = [
  {
    slug: "biet-thu-son-da-hat-mau-cat",
    name: "Biệt thự đá hạt màu cát",
    type: "biet-thu",
    place: "",
    area: "",
    stone: "Đá hạt, joint khối ngang",
    duration: "",
    image: IMG.bietThu,
    solution:
      "Tường mới tô cần kiểm tra độ ẩm trước khi lót kháng kiềm. Joint chia theo nhịp cửa sổ để mặt đứng cân, chân đế đậm hơn một tông để giấu bụi mưa bắn.",
  },
  {
    slug: "nha-pho-gia-granite-xam",
    name: "Nhà phố giả granite xám",
    type: "nha-pho",
    place: "",
    area: "",
    stone: "Giả granite xám nhạt",
    duration: "",
    image: IMG.nhaPho,
    solution:
      "Mặt tiền hẹp, cao nên kẻ joint đứng để kéo chiều cao. Cần che kín khu vực lân cận, chọn thời điểm ít gió để phun.",
  },
  {
    slug: "quan-cafe-van-travertine",
    name: "Quán cafe vân travertine",
    type: "cafe-showroom",
    place: "",
    area: "",
    stone: "Vân travertine ấm",
    duration: "",
    image: IMG.cafe,
    solution:
      "Mảng tường chính làm vân ngang lỗ rỗ, phủ mờ để đèn vàng không lóa. Có thể bố trí thi công ngoài giờ sau khi thống nhất với chủ quán.",
  },
  {
    slug: "showroom-van-cam-thach-kem",
    name: "Showroom vân cẩm thạch kem",
    type: "cafe-showroom",
    place: "",
    area: "",
    stone: "Cẩm thạch vẽ tay",
    duration: "",
    image: IMG.showroom,
    solution:
      "Vân chéo nhạt để làm nền cho quần áo tối màu. Tường thạch cao cần xử lý mối nối trước khi bả.",
  },
  {
    slug: "sanh-thong-tang-bookmatch",
    name: "Sảnh thông tầng vân đối xứng",
    type: "biet-thu",
    place: "",
    area: "",
    stone: "Cẩm thạch bookmatch",
    duration: "",
    image: IMG.sanh,
    solution: "Vẽ đối xứng qua trục giữa sảnh, mảng liền không có đường ron nối tấm như đá ốp.",
  },
  {
    slug: "cong-tuong-rao-da-hat-den",
    name: "Cổng và tường rào đá hạt đậm",
    type: "nha-pho",
    place: "",
    area: "",
    stone: "Đá hạt xám đậm",
    duration: "",
    image: IMG.cong,
    solution:
      "Trụ cổng cần kiểm tra nguồn ẩm ở chân trước khi chống thấm. Nắp trụ làm tông sáng để tách khối và thoát nước khỏi mặt đá.",
  },
];
