import { IMG, type Img } from "@/lib/images";
import type { Faq } from "@/lib/seo";
import type { SiloPath } from "@/lib/site";

export type SubPage = {
  path: SiloPath;
  crumb: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  hero: Img;
  gallery: Img[];
  traits: { name: string; text: string }[];
  steps: { name: string; text: string }[];
  priceNote: string;
  priceFactors: string[];
  notes: string[];
  specs?: { name: string; value: string }[];
  faqs: Faq[];
  related: SiloPath[];
};

export const SUB_PAGES: Record<SiloPath, SubPage> = {
  "/son-gia-da-hoa-cuong": {
    path: "/son-gia-da-hoa-cuong",
    crumb: "Hoa cương (Granite)",
    title: "Thi Công Sơn Đá Hoa Cương (Granite) TPHCM | Bền Đẹp Như Đá Thật",
    description:
      "Chuyên thi công sơn giả đá hoa cương Granite hạt tự nhiên tại TPHCM. Bề mặt cứng cáp, kháng UV, nhẹ bằng 1/10 đá thật. Báo giá trọn gói, mang mẫu tận nơi.",
    h1: "Dịch Vụ Thi Công Sơn Đá Hoa Cương (Granite) Cao Cấp Tại TP.HCM",
    answer:
      "Sơn giả đá hoa cương mô phỏng đốm hạt granite trên bề mặt liền mảng với độ chân thực cao. songiada.com thi công chuyên nghiệp tại TP.HCM cho nhà phố, biệt thự và cột, giá tham khảo 450.000 đến 550.000 đ/m². Chốt màu hạt, độ lì và cỡ joint trên mẫu thật tại công trình trước khi phun. Cam kết đúng mẫu đã duyệt.",
    hero: IMG.nhaPho,
    gallery: [IMG.mauGranite, IMG.nhaPho, IMG.bietThu],
    traits: [
      {
        name: "Đốm hạt sắc nét như đá thật",
        text: "Phối hạt theo mẫu granite cao cấp, giữ mật độ đều trên cả mảng tường. Không loang lổ.",
      },
      {
        name: "Bề mặt lì, dễ vệ sinh",
        text: "Lớp phủ bảo vệ hạn chế bám bẩn; vệ sinh đơn giản bằng nước và chổi mềm. Bền màu 3 năm+.",
      },
      {
        name: "Joint đá khối chuẩn kiến trúc",
        text: "Chia ô theo nhịp kiến trúc, giữ mép joint thẳng tại góc và quanh cửa. Vẻ đẹp như đá khối.",
      },
    ],
    steps: [
      {
        name: "Khảo sát nền",
        text: "Kiểm tra ẩm, nứt, độ phẳng và các điểm thấm trước khi chọn hệ lót.",
      },
      {
        name: "Duyệt mẫu granite",
        text: "Phun mẫu tại công trình để chốt tông, mật độ hạt và độ lì.",
      },
      {
        name: "Lót và chia joint",
        text: "Lót kháng kiềm, sơn nền cùng tông rồi đặt băng joint theo cỡ ô đã chốt.",
      },
      {
        name: "Phun và phủ bảo vệ",
        text: "Phun đều từng mảng, bóc joint đúng lúc, phủ khi lớp đá đã khô.",
      },
    ],
    priceNote:
      "Giá tham khảo 450.000 đến 550.000 đ/m². Báo giá chính thức tách rõ xử lý nền, các lớp vật tư và giàn giáo sau khảo sát.",
    priceFactors: [
      "Tình trạng tường và chống thấm",
      "Mật độ joint, chiều cao thi công",
      "Cỡ hạt, số màu và diện tích",
    ],
    notes: [
      "Không phun lên nền còn ẩm.",
      "Dùng lớp phủ ngoại thất phù hợp cho mảng hướng nắng.",
      "Phun trọn mảng với cùng lô vật liệu để hạn chế lệch màu.",
    ],
    faqs: [
      {
        q: "Sơn giả đá hoa cương hợp vị trí nào?",
        a: "Mặt tiền nhà phố, biệt thự, mảng tường lớn và cột vuông hoặc tròn. Mẫu và hệ phủ được chọn theo vị trí trong nhà hay ngoài trời.",
      },
      {
        q: "Giá thi công granite là bao nhiêu?",
        a: "Giá tham khảo 450.000 đến 550.000 đ/m². Giá cuối cùng phụ thuộc hiện trạng nền, giàn giáo và chi tiết joint, chốt sau khảo sát.",
      },
    ],
    specs: [
      { name: "Nền tương thích", value: "Tường bê tông, xây tô đủ khô (tối thiểu 28 ngày), bả đã lót kháng kiềm" },
      { name: "Cấu tạo lớp", value: "Lót kháng kiềm → sơn nền cùng tông → lớp hạt granite → phủ bảo vệ ngoại thất" },
      { name: "Xử lý joint", value: "Kẻ ô 60-90cm mô phỏng đá khối, mép joint căn theo cửa và ban công" },
      { name: "Lỗi thường gặp", value: "Màu loang do mật độ hạt không đều, joint lệch nhịp, phồng khi nền ẩm" },
      { name: "Ứng dụng chính", value: "Mặt tiền nhà phố, biệt thự, tường rào, cột vuông hoặc tròn" },
    ],
    related: ["/son-gia-da-hat", "/son-gia-da-mat-tien", "/son-cot-gia-da"],
  },
  "/son-cot-gia-da": {
    path: "/son-cot-gia-da",
    crumb: "Sơn cột giả đá",
    title: "Thi Công Sơn Cột Giả Đá Tròn Vuông TPHCM | Không Mí Nối",
    description:
      "Đơn vị chuyên sơn cột giả đá tròn, cột vuông, trụ cổng và phào chỉ tại TPHCM. Kỹ thuật xử lý vân liền mạch không lộ mí nối, phủ bóng kháng nước. Tư vấn & báo giá chi tiết.",
    h1: "Thi Công Sơn Cột Giả Đá Tròn, Cột Vuông & Phào Chỉ Tại TP.HCM",
    answer:
      "Sơn cột giả đá tạo bề mặt đá liền trên cột tròn, cột vuông, đầu cột và trụ cổng mà không phải cắt ghép đá tấm. songiada.com đo chiều cao, chu vi và chi tiết đầu cột để báo theo mét dài hoặc trọn gói đầu cột. Mẫu được duyệt tại công trình, bảo hành 3 năm bằng hợp đồng.",
    hero: IMG.cong,
    gallery: [IMG.cong, IMG.bietThu, IMG.sanh],
    traits: [
      {
        name: "Ôm được cột tròn",
        text: "Lớp sơn theo đường cong, không cần chia thành nhiều miếng đá nhỏ.",
      },
      {
        name: "Gọn mép cột vuông",
        text: "Cạnh cột và joint được lấy dấu trước để đường nét không lệch.",
      },
      {
        name: "Đầu cột, trụ cổng",
        text: "Tách riêng chi tiết phào và chân cột để chốt khối lượng rõ ràng.",
      },
    ],
    steps: [
      {
        name: "Đo cột và chi tiết",
        text: "Ghi chiều cao, chu vi, số lượng cột và hình dáng đầu cột.",
      },
      { name: "Xử lý chân cột", text: "Kiểm tra thấm và lớp nền, xử lý trước khi lót." },
      {
        name: "Duyệt màu và vân",
        text: "Chọn granite, đá hạt hay cẩm thạch theo kiến trúc và vị trí.",
      },
      {
        name: "Thi công, nghiệm thu",
        text: "Hoàn thiện quanh cột, kiểm tra các mặt và đối chiếu mẫu đã duyệt.",
      },
    ],
    priceNote:
      "Cột tính theo mét dài hoặc trọn gói đầu cột sau khảo sát. Không áp giá tường theo m² cho mọi hình dáng cột.",
    priceFactors: [
      "Chiều cao và chu vi cột",
      "Cột tròn, vuông và số lượng",
      "Độ phức tạp đầu cột, chân cột và giàn giáo",
    ],
    notes: [
      "Chân cột ngoài trời cần xử lý nguồn thấm trước.",
      "Chốt màu cột cùng mặt tiền hoặc tường rào.",
      "Che kỹ cửa, nền và đồ kim loại gần vị trí phun.",
    ],
    faqs: [
      {
        q: "Sơn cột giả đá tính giá thế nào?",
        a: "Báo theo mét dài hoặc trọn gói đầu cột. Cần chiều cao, chu vi, số lượng và ảnh hiện trạng để chốt khối lượng, không có một mức cố định cho mọi cột.",
      },
      {
        q: "Cột tròn có tạo vân cẩm thạch được không?",
        a: "Được. Thợ chốt hướng vân và độ bóng trên mẫu trước, rồi nối nhịp vân quanh cột để bề mặt liền mạch.",
      },
    ],
    specs: [
      { name: "Nền tương thích", value: "Cột bê tông, trụ cổng, cột tròn hoặc vuông; chân cột ngoài trời cần xử lý nguồn thấm trước" },
      { name: "Cấu tạo lớp", value: "Lót kháng kiềm → sơn nền → tạo đá ôm theo đường cong → phủ bóng kháng nước" },
      { name: "Xử lý vân", value: "Cột tròn vân liền mạch không mí nối; cột vuông lấy dấu mép trước khi kẻ joint" },
      { name: "Lỗi thường gặp", value: "Mí nối vân gãy ở cung tròn, đổ khối trên đầu cột, lệch joint ở góc cột vuông" },
      { name: "Cách tính giá", value: "Báo theo mét dài hoặc trọn gói đầu cột sau khi đo chu vi và chiều cao" },
    ],
    related: ["/son-gia-da-hoa-cuong", "/son-gia-da-cam-thach", "/son-gia-da-biet-thu"],
  },
  "/son-gia-da-mat-tien": {
    path: "/son-gia-da-mat-tien",
    crumb: "Mặt tiền",
    title: "Thi Công Sơn Giả Đá Mặt Tiền Nhà Phố TPHCM | Chống Thấm, Nhẹ An Toàn",
    description:
      "Giải pháp sơn giả đá mặt tiền nhà phố thay thế đá ốp nặng tại TPHCM. An toàn cho nhà cao tầng, chống nứt chân chim, thi công gọn gàng cả trong hẻm. Nhận bảng giá mới nhất.",
    h1: "Dịch Vụ Thi Công Sơn Giả Đá Mặt Tiền Nhà Phố & Shophouse Tại TP.HCM",
    answer:
      "Sơn giả đá mặt tiền là giải pháp hoàn thiện tường ngoài, cột và gờ chỉ cho nhà phố, biệt thự với vẻ đẹp như ốp đá khối nhưng nhẹ hơn khoảng 95% theo trọng lượng ốp cùng diện tích. Giá từ 400.000 đến 600.000 đ/m², không gia cố kết cấu, phù hợp cả nhà xây mới lẫn nhà cải tạo tại TP.HCM. Đã bàn giao 150+ công trình.",
    hero: IMG.nhaPho,
    gallery: [IMG.nhaPho, IMG.cong, IMG.bietThu],
    traits: [
      {
        name: "Chịu nắng Tây, không lo phai màu",
        text: "Hệ phủ ngoại thất chống tia UV chuyên dụng, hạt màu tự nhiên. 150+ công trình đã kiểm chứng độ bền 3 năm+.",
      },
      {
        name: "An toàn tuyệt đối - Không rơi đá",
        text: "Lớp đá chỉ vài milimet, không có viên ốp bong ra từ tầng cao. Đặc biệt an toàn cho nhà phố mật độ cao.",
      },
      {
        name: "Vẻ đẹp như đá thật, chi phí tiết kiệm",
        text: "Chia joint theo nhịp kiến trúc, mặt tiền cân đối. Tiết kiệm 60-70% so với ốp đá tự nhiên.",
      },
    ],
    steps: [
      {
        name: "Đo mặt đứng",
        text: "Đo từng mảng, chụp hiện trạng, đánh dấu vết nứt chân chim và điểm thấm.",
      },
      {
        name: "Chia joint trên bản vẽ",
        text: "Vẽ cỡ ô đá lên ảnh mặt tiền để chủ nhà hình dung trước.",
      },
      {
        name: "Che chắn, dựng giáo",
        text: "Bọc cửa kính, lan can, xe cộ. Giàn giáo có lưới chắn bụi sơn.",
      },
      {
        name: "Lót, phun đá, phủ",
        text: "Lót kháng kiềm, sơn nền, dán joint, phun hạt, bóc băng và phủ bảo vệ.",
      },
    ],
    priceNote: "Mặt tiền thường nằm ở khoảng giữa đến cao do cần giàn giáo và kẻ joint.",
    priceFactors: [
      "Số tầng và cách dựng giáo",
      "Mật độ chỉ joint, gờ phào",
      "Tường mới hay tường cũ cần cạo",
    ],
    notes: [
      "Không phun khi tường còn ẩm hoặc dự báo mưa trong ngày.",
      "Chân tường sát nền cần chống thấm ngược trước, nếu không nước sẽ đẩy lớp sơn.",
      "Máng xối và gờ cửa sổ phải thoát nước ra ngoài, tránh vệt ố chảy dọc mặt đá.",
    ],
    faqs: [
      {
        q: "Mặt tiền hướng Tây có dùng sơn giả đá được không?",
        a: "Được, nếu dùng phủ ngoại thất chống UV và để tường khô đúng ngày trước khi phủ. Tông xám, be trung tính ít lộ phai hơn tông đỏ, nâu đậm.",
      },
      {
        q: "Đang ở có thi công mặt tiền được không?",
        a: "Được. Công việc chủ yếu ngoài nhà. Chúng tôi che kín cửa, hẹn giờ phun, dùng sơn gốc nước nên mùi nhẹ.",
      },
    ],
    specs: [
      { name: "Nền tương thích", value: "Tường ngoại thất nhà phố; kiểm tra ẩm, nứt, giàn giáo và hướng nắng trước khi làm" },
      { name: "Cấu tạo lớp", value: "Xử lý nền/chống thấm → lót kháng kiềm → tạo đá → phủ ngoại thất chống UV" },
      { name: "Xử lý joint", value: "Chia ô theo nhịp cửa và ban công, cỡ 30-60cm tùy tỷ lệ mặt tiền" },
      { name: "Lỗi thường gặp", value: "Cháy màu mặt hướng Tây, joint rối trên mặt hẹp, bụi đường bám trên màu sáng" },
      { name: "Ứng dụng chính", value: "Mặt tiền nhà phố, shophouse, mảng tường trong hẻm" },
    ],
    related: ["/son-gia-da-biet-thu", "/son-gia-da-hat"],
  },
  "/son-gia-da-biet-thu": {
    path: "/son-gia-da-biet-thu",
    crumb: "Biệt thự",
    title: "Thi Công Sơn Giả Đá Biệt Thự Trọn Gói TPHCM | Phối Màu Kiến Trúc",
    description:
      "Dịch vụ thi công sơn đá biệt thự trọn gói (mặt tiền, cột sảnh, tường rào) tại TPHCM. Làm việc với KTS, cung cấp bảng mẫu thực tế tại công trình, bảo hành 3 năm.",
    h1: "Thi Công Sơn Đá & Sơn Giả Đá Biệt Thự Trọn Gói Chuyên Nghiệp",
    answer:
      "songiada.com nhận thầu trọn gói sơn giả đá biệt thự, có hợp đồng rõ ràng và bảo hành 3 năm. Sơn dùng cho tường bao, cột, phào chỉ, sảnh và cổng để toàn bộ ngôi nhà có chung một chất đá liền mạch từ cổng vào nhà. Giá thi công 400.000 đến 600.000 đ/m², mẫu được duyệt ngoài nắng trước khi làm đại trà, cam kết đúng mẫu đã duyệt.",
    hero: IMG.bietThu,
    gallery: [IMG.bietThu, IMG.sanh, IMG.cong],
    traits: [
      {
        name: "Liền chất từ cổng vào nhà",
        text: "Một mã đá đồng bộ cho tường rào, trụ cổng, mặt tiền giúp tổng thể sang trọng, đầm chắc.",
      },
      {
        name: "Phào chỉ tân cổ điển hoàn hảo",
        text: "Sơn ôm được mọi đường cong, gờ phào tân cổ điển mà đá tấm khó cắt ghép. Không lộ mối nối.",
      },
      {
        name: "Sảnh vân đá vẽ tay bookmatch",
        text: "Mảng điểm trong nhà làm vân đối xứng bookmatch, liền mảng lớn không bị chia tấm như đá thật.",
      },
    ],
    steps: [
      {
        name: "Đọc hồ sơ kiến trúc",
        text: "Làm việc với kiến trúc sư về cỡ ô đá, vị trí chuyển vật liệu.",
      },
      { name: "Phun mẫu khổ lớn", text: "Tấm mẫu đủ to để nhìn đúng cỡ hạt từ ngoài cổng." },
      {
        name: "Thi công theo mảng",
        text: "Hoàn thiện từng mặt đứng, tránh nối ca giữa mảng gây lệch màu.",
      },
      {
        name: "Nghiệm thu dưới nắng",
        text: "Đối chiếu với mẫu đã duyệt, dặm lỗi trước khi tháo giáo.",
      },
    ],
    priceNote: "Biệt thự nhiều phào chỉ, vân vẽ tay sảnh thường ở khoảng trên.",
    priceFactors: [
      "Số lượng phào, cột, chi tiết cong",
      "Phối nhiều màu đá",
      "Chiều cao thông tầng",
    ],
    notes: [
      "Chốt vị trí đèn hắt, bảng số nhà trước khi phun để không khoan vá sau.",
      "Sân vườn phải che kỹ, hạt đá bám lá rất khó vệ sinh.",
      "Giữ lại một ít vật liệu cùng lô để dặm vá sau này.",
    ],
    faqs: [
      {
        q: "Biệt thự tân cổ điển nên chọn loại nào?",
        a: "Đá hạt hoặc giả granite tông kem, be kèm joint ngang sâu cho phần đế. Phần trên làm mịn hơn để nhìn nhẹ, giữ được tỷ lệ cổ điển.",
      },
      {
        q: "Có phối được sơn giả đá với gỗ, lam nhôm không?",
        a: "Được. Sơn giả đá làm nền trung tính, gỗ và lam tạo điểm ấm. Nên chốt ranh vật liệu bằng rãnh bóng để mép gọn.",
      },
    ],
    specs: [
      { name: "Nền tương thích", value: "Nhiều bề mặt trong cùng công trình — mặt tiền, cột sảnh, tường rào, nội thất" },
      { name: "Cấu tạo lớp", value: "Phối nhiều hệ sơn theo từng hạng mục, giữ cùng lô vật tư cho mỗi mảng" },
      { name: "Xử lý joint", value: "Phối tông màu và cỡ joint thống nhất giữa các hạng mục theo bản vẽ kiến trúc" },
      { name: "Lỗi thường gặp", value: "Lệch tông giữa các hạng mục thi công khác ngày, vân không đồng nhất" },
      { name: "Làm việc", value: "Bảng mẫu thực tế tại công trình, phối màu trực tiếp với chủ nhà hoặc KTS" },
    ],
    related: ["/son-gia-da-mat-tien", "/son-gia-da-cam-thach"],
  },
  "/son-gia-da-cam-thach": {
    path: "/son-gia-da-cam-thach",
    crumb: "Cẩm thạch",
    title: "Thi Công Sơn Giả Đá Cẩm Thạch (Marble) Vân Mây TPHCM | Chuẩn Thẩm Mỹ",
    description:
      "Thi công sơn giả đá cẩm thạch Marble bóng/mờ mịn cho sảnh, vách tivi, trần vòm & biệt thự tân cổ điển tại TPHCM. Thợ tay nghề cao, vẽ vân thủ công sắc nét, bảo hành 3 năm.",
    h1: "Dịch Vụ Thi Công Sơn Giả Đá Cẩm Thạch (Marble) Vân Mây Nghệ Thuật",
    answer:
      "Sơn giả đá cẩm thạch là kỹ thuật vẽ vân tay nhiều lớp rồi phủ bóng, tái hiện đá marble trên tường, cột, quầy lễ tân. Mảng lớn liền mạch, không chia tấm, giá 500.000 đến 600.000 đ/m² tùy độ phức tạp của vân.",
    hero: IMG.sanh,
    gallery: [IMG.sanh, IMG.showroom, IMG.mauCamThach],
    traits: [
      { name: "Vân theo ý", text: "Hướng vân, độ đậm, sắc đồng hay xám được vẽ theo phối cảnh." },
      {
        name: "Đối xứng bookmatch",
        text: "Vẽ đối xứng qua trục mà đá thật phải xẻ cặp từ một khối.",
      },
      { name: "Bóng hoặc mờ", text: "Phủ bóng gương cho sảnh, phủ lụa cho phòng ngủ đỡ chói." },
    ],
    steps: [
      {
        name: "Chọn ảnh đá tham chiếu",
        text: "Gửi ảnh phiến đá bạn thích, thợ tách màu nền và lớp vân.",
      },
      { name: "Vẽ mẫu tay", text: "Mẫu nhỏ để chốt màu, nét vân, độ bóng." },
      {
        name: "Làm nền thật phẳng",
        text: "Vân marble lộ mọi gợn tường, nên bả và chà kỹ hơn các loại khác.",
      },
      {
        name: "Vẽ vân, phủ, đánh bóng",
        text: "Một thợ chính giữ tay vẽ suốt mảng để nét đồng nhất.",
      },
    ],
    priceNote: "Vân vẽ tay, bóng gương nằm ở khoảng cao.",
    priceFactors: ["Độ dày và số màu vân", "Yêu cầu đối xứng", "Độ bóng hoàn thiện"],
    notes: [
      "Ưu tiên trong nhà hoặc nơi có mái che, phủ bóng ngoài nắng nhanh mờ.",
      "Góc đèn rọi sát tường sẽ làm lộ gợn, nên chốt đèn trước khi làm nền.",
      "Không lau bằng chất tẩy axit.",
    ],
    faqs: [
      {
        q: "Vân vẽ tay có giống nhau giữa các mảng không?",
        a: "Cùng tông, cùng nhịp nhưng không lặp y hệt, giống đá thật. Nếu cần hai mảng đối xứng, thợ vẽ theo đường trục đã chốt.",
      },
      {
        q: "Có làm được trên tủ, tấm MDF không?",
        a: "Được với tấm chống ẩm đã xử lý mối nối. Tấm co ngót dễ nứt chân chim tại khe, nên cần băng lưới và bả nối trước.",
      },
    ],
    specs: [
      { name: "Nền tương thích", value: "Nội thất phẳng — vách sảnh, tivi, trần vòm; nền bả phải phủ mịn trước khi vẽ vân" },
      { name: "Cấu tạo lớp", value: "Bả phẳng → lót → sơn nền trắng → vẽ vân tay nhiều lớp → phủ bóng hoặc lụa" },
      { name: "Xử lý vân", value: "Không kẻ joint — vân chạy liền mạch; hỗ trợ đối xứng bookmatch theo yêu cầu" },
      { name: "Lỗi thường gặp", value: "Vân gãy tại góc, vân rối do phối màu sai tỷ lệ, lộ nếp bả khi nền không phẳng" },
      { name: "Ứng dụng chính", value: "Sảnh, vách tivi, trần vòm, biệt thự tân cổ điển" },
    ],
    related: ["/son-gia-da-quan-cafe-showroom", "/son-gia-da-biet-thu"],
  },
  "/son-gia-da-hat": {
    path: "/son-gia-da-hat",
    crumb: "Đá hạt",
    title: "Thi Công Sơn Đá Hạt Tự Nhiên (Sơn Đá Gai) Ngoại Thất TPHCM",
    description:
      "Nhận thi công sơn đá hạt tự nhiên (sơn giả đá hạt, đá gai sần) cho mảng tường lớn, hàng rào, chân tường tại TPHCM. Bền màu ngoài trời, tối ưu chi phí. Khảo sát miễn phí.",
    h1: "Thi Công Sơn Đá Hạt Tự Nhiên Chống Thấm, Chống Rêu Mốc Tại TP.HCM",
    answer:
      "Sơn giả đá hạt là hỗn hợp hạt đá tự nhiên hoặc hạt màu trong nhựa acrylic, phun thành lớp sần nhìn như đá granite, sa thạch. Loại này che khuyết điểm tốt, bền ngoài trời, giá thi công 400.000 đến 480.000 đ/m².",
    hero: IMG.cong,
    gallery: [IMG.cong, IMG.mauDaHat, IMG.mauGranite],
    traits: [
      { name: "Chịu ngoại thất", text: "Màu nằm trong hạt đá nên ít bạc hơn sơn màu pha." },
      { name: "Che gợn nền", text: "Bề mặt sần giúp che các vết bả không đều nhỏ." },
      { name: "Nhiều cỡ hạt", text: "Hạt mịn cho nội thất, hạt thô cho tường rào, trụ cổng." },
    ],
    steps: [
      { name: "Chọn mã hạt", text: "Xem bảng mẫu thật dưới ánh sáng công trình." },
      { name: "Lót và sơn nền cùng tông", text: "Nền cùng màu hạt để không lộ trắng ở khe." },
      {
        name: "Phun hạt hai lượt",
        text: "Súng phễu, giữ khoảng cách đều để mật độ hạt không loang.",
      },
      { name: "Phủ khóa hạt", text: "Phủ sau khi lớp hạt khô hẳn, chống bám bẩn." },
    ],
    priceNote: "Đá hạt phẳng, ít joint thường ở khoảng thấp.",
    priceFactors: ["Cỡ hạt và độ dày lớp phun", "Số màu phối", "Diện tích liền mảng"],
    notes: [
      "Phun sớm khi lớp nền chưa khô gây đục trắng, phải cạo làm lại.",
      "Một mảng tường phun trọn trong một ca, cùng lô vật liệu.",
      "Khu vực tay người chạm thường xuyên nên chọn hạt mịn.",
    ],
    faqs: [
      {
        q: "Đá hạt có bám bụi không?",
        a: "Bề mặt sần giữ bụi nhiều hơn mặt bóng. Lớp phủ giúp nước mưa rửa trôi phần lớn, tường sát đường nên xịt rửa mỗi năm.",
      },
      {
        q: "Đá hạt khác giả granite ở đâu?",
        a: "Giả granite là một kiểu đá hạt dùng hạt nhiều màu có đốm đen, trắng mô phỏng mica và thạch anh, thường kẻ joint khổ lớn.",
      },
    ],
    specs: [
      { name: "Nền tương thích", value: "Tường ngoại thất, tường rào, chân tường; bắt buộc chống thấm vị trí sát đất" },
      { name: "Cấu tạo lớp", value: "Chống thấm/lót kháng kiềm → sơn nền → phun hạt đá tự nhiên → phủ chống UV" },
      { name: "Xử lý joint", value: "Thường để liền mảng hoặc kẻ ô lớn; cỡ hạt mịn đến vừa tùy diện tích" },
      { name: "Lỗi thường gặp", value: "Bạc màu khi dùng phủ nội thất ngoài trời, rơi hạt do keo không đủ, rêu chân tường ngấm" },
      { name: "Ứng dụng chính", value: "Tường rào, trụ cổng, mảng tường lớn ngoài trời, chân tường" },
    ],
    related: ["/son-gia-da-mat-tien", "/son-gia-da-va-op-da-tu-nhien"],
  },
  "/son-gia-da-quan-cafe-showroom": {
    path: "/son-gia-da-quan-cafe-showroom",
    crumb: "Cafe, showroom",
    title: "Sơn giả đá quán cafe, showroom | songiada.com",
    description:
      "Sơn giả đá cho quán cafe, showroom: thi công theo ca, mùi nhẹ, mảng điểm ăn ảnh. 400.000 đến 600.000 đ/m².",
    h1: "Sơn giả đá quán cafe và showroom",
    answer:
      "Sơn giả đá cho quán cafe, showroom tạo mảng nền có chất liệu cho quầy, tường trưng bày và mặt tiền mà không tốn tải ốp đá. Giá 400.000 đến 600.000 đ/m², có thể thi công theo ca đêm để kịp ngày khai trương.",
    hero: IMG.cafe,
    gallery: [IMG.cafe, IMG.showroom, IMG.sanh],
    traits: [
      {
        name: "Nền cho sản phẩm",
        text: "Tông đá ấm, ít bóng giúp hàng hóa nổi và ảnh chụp không lóa.",
      },
      { name: "Nhẹ cho nhà thuê", text: "Không khoan neo đá tấm, trả mặt bằng đỡ tốn." },
      { name: "Kịp tiến độ", text: "Sơn gốc nước mùi nhẹ, sắp lịch theo giờ đóng cửa." },
    ],
    steps: [
      { name: "Xem concept", text: "Làm theo moodboard của thiết kế, đề xuất mã đá gần nhất." },
      {
        name: "Mẫu dưới đèn thật",
        text: "Đèn vàng làm đổi màu đá, nên duyệt mẫu ngay tại mặt bằng.",
      },
      {
        name: "Thi công theo ca",
        text: "Che sàn, đồ nội thất, chia khu để không chặn các tổ khác.",
      },
      { name: "Bàn giao kèm hướng dẫn", text: "Cách lau, cách dặm khi xe đẩy, ghế va vào tường." },
    ],
    priceNote: "Diện tích nhỏ, thi công đêm thường ở khoảng trên.",
    priceFactors: [
      "Giờ thi công cho phép",
      "Kết hợp logo, chữ nổi",
      "Tường thạch cao hay tường xây",
    ],
    notes: [
      "Quầy bar chỉ nên làm mặt đứng, mặt bàn chịu nước và cà phê nên dùng đá thật hoặc vật liệu chuyên dụng.",
      "Tường thạch cao cần xử lý mối nối trước để tránh nứt.",
      "Chừa thời gian khô hẳn trước khi kê đồ sát tường.",
    ],
    faqs: [
      {
        q: "Quán đang mở cửa thi công được không?",
        a: "Được nếu chia khu và làm ngoài giờ. Sơn gốc nước ít mùi, nhưng công đoạn chà nhám nên làm khi không có khách.",
      },
      {
        q: "Cần đặt lịch trước bao lâu?",
        a: "Nên liên hệ sớm để kịp khảo sát và duyệt mẫu. Mẫu chốt xong thì lịch thi công mới chính xác.",
      },
    ],
    related: ["/son-gia-da-cam-thach", "/son-gia-da-hat"],
  },
  "/son-gia-da-va-op-da-tu-nhien": {
    path: "/son-gia-da-va-op-da-tu-nhien",
    crumb: "So với đá tự nhiên",
    title: "Sơn giả đá và ốp đá tự nhiên: nên chọn gì? | songiada.com",
    description:
      "So sánh sơn giả đá với ốp đá tự nhiên về chi phí, trọng lượng, độ bền, tiến độ, bảo trì để chọn đúng cho từng vị trí.",
    h1: "Sơn giả đá hay ốp đá tự nhiên",
    answer:
      "Chọn sơn giả đá khi cần mặt đá cho tường, cột, cổng mà muốn nhẹ, ít mối nối và giá 400.000 đến 600.000 đ/m². Chọn đá tự nhiên cho sàn, bậc thang, chân tường chịu va đập mạnh, hoặc khi muốn độ sâu vân của đá nguyên khối.",
    hero: IMG.soSanh,
    gallery: [IMG.soSanh, IMG.bietThu, IMG.mauDaHat],
    traits: [
      {
        name: "Trọng lượng",
        text: "Lớp sơn đá chỉ vài kg mỗi m². Đá ốp dày 2 cm nặng khoảng 50 đến 60 kg/m².",
      },
      {
        name: "Mối nối",
        text: "Sơn chia joint tùy ý. Đá tấm có mối nối thật, dễ thấm và ố nếu chít kém.",
      },
      {
        name: "Va đập",
        text: "Đá thật chịu va đập tốt hơn hẳn. Sơn giả đá trầy thì dặm lại được tại chỗ.",
      },
    ],
    steps: [
      { name: "Liệt kê vị trí", text: "Tách mảng chịu va chạm và mảng chỉ để ngắm." },
      {
        name: "Phối vật liệu",
        text: "Đá thật cho bậc tam cấp, sơn giả đá cùng tông cho tường phía trên.",
      },
      { name: "So mẫu cạnh nhau", text: "Đặt tấm sơn sát viên đá thật để khớp màu." },
      { name: "Chốt ngân sách", text: "Tính riêng từng vật liệu, tránh đội giá vì ốp toàn bộ." },
    ],
    priceNote:
      "Sơn giả đá 400.000 đến 600.000 đ/m². Đá ốp tự nhiên thường cao hơn nhiều, tùy loại đá và công ốp.",
    priceFactors: ["Loại đá đem so sánh", "Chi phí gia cố kết cấu", "Công cắt ghép góc cạnh"],
    notes: [
      "Ốp đá mặt tiền cao tầng cần neo cơ khí, không chỉ dán vữa.",
      "Sơn giả đá không che được tường kết cấu đang nứt động.",
      "Phối hai vật liệu nên có rãnh phân cách để không so lệch màu.",
    ],
    faqs: [
      {
        q: "Nhìn gần có phân biệt được không?",
        a: "Chạm tay và soi mối nối thì người trong nghề nhận ra. Ở khoảng cách từ sân, vỉa hè, bề mặt làm đúng rất khó phân biệt.",
      },
      {
        q: "Có phối đá thật và sơn giả đá trên cùng mặt tiền được không?",
        a: "Được và nên làm: đá thật ở chân tường, sơn giả đá cùng tông ở trên. Vừa bền chỗ va chạm vừa đỡ chi phí.",
      },
    ],
    related: ["/son-gia-da-hat", "/son-gia-da-mat-tien"],
  },
};

export const SERVICE_ITEMS = [
  {
    to: "/son-gia-da-hoa-cuong",
    title: "Sơn giả đá hoa cương (Granite)",
    line: "Hạt sắc nét, bề mặt lì, ít bám bẩn. Hợp với mặt tiền nhà phố và mảng tường lớn.",
    img: IMG.mauGranite,
  },
  {
    to: "/son-gia-da-hat",
    title: "Sơn giả đá hạt",
    line: "Chịu nắng mưa tốt, có xử lý chống thấm. Chi phí thấp hơn ốp đá tự nhiên.",
    img: IMG.cong,
  },
  {
    to: "/son-gia-da-cam-thach",
    title: "Sơn giả đá cẩm thạch (Marble)",
    line: "Vân vẽ tay, liền mạch. Dùng cho sảnh, quầy lễ tân hoặc vách điểm nhấn.",
    img: IMG.sanh,
  },
  {
    to: "/son-gia-da-mat-tien",
    title: "Sơn giả đá mặt tiền",
    line: "Nền được xử lý trước, joint kẻ thẳng, có lớp phủ bảo vệ cho mặt tiền hướng nắng.",
    img: IMG.nhaPho,
  },
  {
    to: "/son-cot-gia-da",
    title: "Sơn cột giả đá",
    line: "Cột tròn, cột vuông, đầu cột, trụ cổng. Báo giá theo mét dài hoặc theo đầu cột.",
    img: IMG.cong,
  },
  {
    to: "/son-gia-da-biet-thu",
    title: "Sơn giả đá biệt thự",
    line: "Nhận trọn gói biệt thự. Thi công nhẹ hơn ốp đá, có hợp đồng và bảo hành 3 năm.",
    img: IMG.bietThu,
  },
] as const;

export const STONE_SAMPLES = [
  {
    name: "Đá hạt",
    img: IMG.mauDaHat,
    text: "Hạt đá nổi, bám ngoài trời tốt. Hợp tường rào, trụ cổng, mặt tiền.",
    to: "/son-gia-da-hat" as const,
  },
  {
    name: "Đá cẩm thạch",
    img: IMG.mauCamThach,
    text: "Vân vẽ tay, phủ bóng hoặc lụa. Hợp sảnh, quầy lễ tân, mảng điểm.",
    to: "/son-gia-da-cam-thach" as const,
  },
  {
    name: "Hoa cương (Granite)",
    img: IMG.mauGranite,
    text: "Đốm mica nhiều màu, kẻ joint khổ lớn. Hợp chân đế biệt thự, nhà phố.",
    to: "/son-gia-da-hoa-cuong" as const,
  },
];

export const PROCESS_STEPS = [
  {
    name: "Khảo sát",
    text: "Đo đạc, đo độ ẩm và pH nền tường, kiểm tra vết nứt và hướng nắng trực tiếp tại công trình.",
  },
  {
    name: "Tư vấn và duyệt mẫu",
    text: "Phun tấm mẫu đúng màu và cỡ hạt. Khách hàng xem mẫu dưới ánh sáng thật rồi chốt.",
  },
  { name: "Báo giá", text: "Báo giá tách riêng vật tư, nhân công, giàn giáo, kèm lịch thi công." },
  {
    name: "Thi công",
    text: "Che chắn, xử lý nền, lót kháng kiềm, phun lớp đá bằng máy nén khí và súng chuyên dụng rồi phủ bảo vệ - mỗi lớp cách nhau đủ thời gian khô. Tiến độ được cập nhật bằng hình ảnh qua Zalo.",
  },
  {
    name: "Nghiệm thu, bảo hành",
    text: "Đối chiếu với mẫu đã duyệt, dặm lỗi rồi bàn giao. Bảo hành 3 năm.",
  },
];
