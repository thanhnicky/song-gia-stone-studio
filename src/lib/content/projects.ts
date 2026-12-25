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
    place: "TP. Thủ Đức",
    area: "420 m²",
    stone: "Đá hạt, joint khối ngang",
    duration: "18 ngày",
    image: IMG.bietThu,
    before: IMG.bietThuTruoc,
    solution:
      "Tường mới tô còn loang ẩm nên chờ khô và lót kháng kiềm hai lượt. Joint chia theo nhịp cửa sổ để mặt đứng cân, chân đế đậm hơn một tông để giấu bụi mưa bắn.",
  },
  {
    slug: "nha-pho-gia-granite-xam",
    name: "Nhà phố giả granite xám",
    type: "nha-pho",
    place: "Quận Bình Thạnh",
    area: "160 m²",
    stone: "Giả granite xám nhạt",
    duration: "10 ngày",
    image: IMG.nhaPho,
    solution:
      "Mặt tiền hẹp, cao nên kẻ joint đứng để kéo chiều cao. Che kín ban công nhà bên, phun buổi sáng khi gió lặng.",
  },
  {
    slug: "quan-cafe-van-travertine",
    name: "Quán cafe vân travertine",
    type: "cafe-showroom",
    place: "Quận 3",
    area: "75 m²",
    stone: "Vân travertine ấm",
    duration: "6 ngày",
    image: IMG.cafe,
    solution:
      "Mảng tường chính làm vân ngang lỗ rỗ, phủ mờ để đèn vàng không lóa. Thi công tối để quán vẫn kịp ngày mở bán.",
  },
  {
    slug: "showroom-van-cam-thach-kem",
    name: "Showroom vân cẩm thạch kem",
    type: "cafe-showroom",
    place: "Quận 1",
    area: "130 m²",
    stone: "Cẩm thạch vẽ tay",
    duration: "12 ngày",
    image: IMG.showroom,
    solution:
      "Vân chéo nhạt để làm nền cho quần áo tối màu. Tường thạch cao được dán lưới mối nối trước khi bả.",
  },
  {
    slug: "sanh-thong-tang-bookmatch",
    name: "Sảnh thông tầng vân đối xứng",
    type: "biet-thu",
    place: "Quận 7",
    area: "48 m²",
    stone: "Cẩm thạch bookmatch",
    duration: "8 ngày",
    image: IMG.sanh,
    solution:
      "Vẽ đối xứng qua trục giữa sảnh, mảng liền cao gần sáu mét không có đường ron như đá tấm.",
  },
  {
    slug: "cong-tuong-rao-da-hat-den",
    name: "Cổng và tường rào đá hạt đậm",
    type: "nha-pho",
    place: "Dĩ An, Bình Dương",
    area: "95 m²",
    stone: "Đá hạt xám đậm",
    duration: "5 ngày",
    image: IMG.cong,
    solution:
      "Trụ cổng hay ẩm chân nên chống thấm trước. Nắp trụ làm tông sáng để tách khối và thoát nước khỏi mặt đá.",
  },
];
