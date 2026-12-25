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
  faqs: Faq[];
  related: SiloPath[];
};

export const SUB_PAGES: Record<SiloPath, SubPage> = {
  "/son-gia-da-mat-tien": {
    path: "/son-gia-da-mat-tien",
    crumb: "Mặt tiền",
    title: "Sơn giả đá mặt tiền nhà phố, biệt thự | songiada.com",
    description:
      "Thi công sơn giả đá mặt tiền tại TP.HCM, 400.000 đến 600.000 đ/m². Chịu nắng mưa, nhẹ, ít mối nối, bảo hành 3 năm.",
    h1: "Sơn giả đá mặt tiền",
    answer:
      "Sơn giả đá mặt tiền là lớp hoàn thiện phun nhiều lớp cho tường ngoài, cột và gờ chỉ, nhìn như ốp đá khối. Giá từ 400.000 đến 600.000 đ/m², không tăng tải cho kết cấu, phù hợp cả nhà xây mới lẫn nhà cải tạo tại TP.HCM.",
    hero: IMG.nhaPho,
    gallery: [IMG.nhaPho, IMG.cong, IMG.bietThu],
    traits: [
      { name: "Chịu nắng Tây", text: "Hệ phủ ngoại thất chống tia UV, chọn hạt màu tự nhiên để mảng hướng nắng không loang." },
      { name: "Không sợ rơi đá", text: "Lớp đá chỉ vài milimet, không có viên ốp bong ra từ tầng cao." },
      { name: "Chỉ joint theo kiến trúc", text: "Chia ô đá theo nhịp cửa và ban công, mặt tiền cân mà không rối." },
    ],
    steps: [
      { name: "Đo mặt đứng", text: "Đo từng mảng, chụp hiện trạng, đánh dấu vết nứt chân chim và điểm thấm." },
      { name: "Chia joint trên bản vẽ", text: "Vẽ cỡ ô đá lên ảnh mặt tiền để chủ nhà hình dung trước." },
      { name: "Che chắn, dựng giáo", text: "Bọc cửa kính, lan can, xe cộ. Giàn giáo có lưới chắn bụi sơn." },
      { name: "Lót, phun đá, phủ", text: "Lót kháng kiềm, sơn nền, dán joint, phun hạt, bóc băng và phủ bảo vệ." },
    ],
    priceNote: "Mặt tiền thường nằm ở khoảng giữa đến cao do cần giàn giáo và kẻ joint.",
    priceFactors: ["Số tầng và cách dựng giáo", "Mật độ chỉ joint, gờ phào", "Tường mới hay tường cũ cần cạo"],
    notes: [
      "Không phun khi tường còn ẩm hoặc dự báo mưa trong ngày.",
      "Chân tường sát nền cần chống thấm ngược trước, nếu không nước sẽ đẩy lớp sơn.",
      "Máng xối và gờ cửa sổ phải thoát nước ra ngoài, tránh vệt ố chảy dọc mặt đá.",
    ],
    faqs: [
      { q: "Mặt tiền hướng Tây có dùng sơn giả đá được không?", a: "Được, nếu dùng phủ ngoại thất chống UV và để tường khô đúng ngày trước khi phủ. Tông xám, be trung tính ít lộ phai hơn tông đỏ, nâu đậm." },
      { q: "Đang ở có thi công mặt tiền được không?", a: "Được. Công việc chủ yếu ngoài nhà. Chúng tôi che kín cửa, hẹn giờ phun, dùng sơn gốc nước nên mùi nhẹ." },
    ],
    related: ["/son-gia-da-biet-thu", "/son-gia-da-hat"],
  },
  "/son-gia-da-biet-thu": {
    path: "/son-gia-da-biet-thu",
    crumb: "Biệt thự",
    title: "Sơn giả đá biệt thự tân cổ điển và hiện đại | songiada.com",
    description:
      "Sơn giả đá biệt thự: chia joint theo kiến trúc, duyệt mẫu thật, bảo hành 3 năm. Báo giá 400.000 đến 600.000 đ/m².",
    h1: "Sơn giả đá biệt thự",
    answer:
      "Sơn giả đá biệt thự dùng cho tường bao, cột, phào chỉ, sảnh và cổng để toàn bộ ngôi nhà có chung một chất đá. Giá thi công 400.000 đến 600.000 đ/m², mẫu được duyệt ngoài nắng trước khi làm đại trà, bảo hành 3 năm.",
    hero: IMG.bietThu,
    gallery: [IMG.bietThu, IMG.sanh, IMG.cong],
    traits: [
      { name: "Liền chất từ cổng vào nhà", text: "Một mã đá cho tường rào, trụ cổng, mặt tiền giúp tổng thể đằm." },
      { name: "Phào chỉ không lộ ghép", text: "Sơn ôm được đường cong, gờ phào tân cổ điển mà đá tấm khó cắt." },
      { name: "Sảnh vân đá vẽ tay", text: "Mảng điểm trong nhà làm vân đối xứng, không bị chia tấm." },
    ],
    steps: [
      { name: "Đọc hồ sơ kiến trúc", text: "Làm việc với kiến trúc sư về cỡ ô đá, vị trí chuyển vật liệu." },
      { name: "Phun mẫu khổ lớn", text: "Tấm mẫu đủ to để nhìn đúng cỡ hạt từ ngoài cổng." },
      { name: "Thi công theo mảng", text: "Hoàn thiện từng mặt đứng, tránh nối ca giữa mảng gây lệch màu." },
      { name: "Nghiệm thu dưới nắng", text: "Đối chiếu với mẫu đã duyệt, dặm lỗi trước khi tháo giáo." },
    ],
    priceNote: "Biệt thự nhiều phào chỉ, vân vẽ tay sảnh thường ở khoảng trên.",
    priceFactors: ["Số lượng phào, cột, chi tiết cong", "Phối nhiều màu đá", "Chiều cao thông tầng"],
    notes: [
      "Chốt vị trí đèn hắt, bảng số nhà trước khi phun để không khoan vá sau.",
      "Sân vườn phải che kỹ, hạt đá bám lá rất khó vệ sinh.",
      "Giữ lại một ít vật liệu cùng lô để dặm vá sau này.",
    ],
    faqs: [
      { q: "Biệt thự tân cổ điển nên chọn loại nào?", a: "Đá hạt hoặc giả granite tông kem, be kèm joint ngang sâu cho phần đế. Phần trên làm mịn hơn để nhìn nhẹ, giữ được tỷ lệ cổ điển." },
      { q: "Có phối được sơn giả đá với gỗ, lam nhôm không?", a: "Được. Sơn giả đá làm nền trung tính, gỗ và lam tạo điểm ấm. Nên chốt ranh vật liệu bằng rãnh bóng để mép gọn." },
    ],
    related: ["/son-gia-da-mat-tien", "/son-gia-da-cam-thach"],
  },
  "/son-gia-da-cam-thach": {
    path: "/son-gia-da-cam-thach",
    crumb: "Cẩm thạch",
    title: "Sơn giả đá cẩm thạch vẽ vân tay | songiada.com",
    description:
      "Sơn giả đá cẩm thạch: vân vẽ tay theo mẫu, đối xứng được, liền mảng lớn. Thi công tại TP.HCM, 400.000 đến 600.000 đ/m².",
    h1: "Sơn giả đá cẩm thạch",
    answer:
      "Sơn giả đá cẩm thạch là kỹ thuật vẽ vân tay nhiều lớp rồi phủ bóng, tái hiện đá marble trên tường, cột, quầy lễ tân. Mảng lớn liền mạch, không chia tấm, giá 400.000 đến 600.000 đ/m² tùy độ phức tạp của vân.",
    hero: IMG.sanh,
    gallery: [IMG.sanh, IMG.showroom, IMG.mauCamThach],
    traits: [
      { name: "Vân theo ý", text: "Hướng vân, độ đậm, sắc đồng hay xám được vẽ theo phối cảnh." },
      { name: "Đối xứng bookmatch", text: "Vẽ đối xứng qua trục mà đá thật phải xẻ cặp từ một khối." },
      { name: "Bóng hoặc mờ", text: "Phủ bóng gương cho sảnh, phủ lụa cho phòng ngủ đỡ chói." },
    ],
    steps: [
      { name: "Chọn ảnh đá tham chiếu", text: "Gửi ảnh phiến đá bạn thích, thợ tách màu nền và lớp vân." },
      { name: "Vẽ mẫu tay", text: "Mẫu nhỏ để chốt màu, nét vân, độ bóng." },
      { name: "Làm nền thật phẳng", text: "Vân marble lộ mọi gợn tường, nên bả và chà kỹ hơn các loại khác." },
      { name: "Vẽ vân, phủ, đánh bóng", text: "Một thợ chính giữ tay vẽ suốt mảng để nét đồng nhất." },
    ],
    priceNote: "Vân vẽ tay, bóng gương nằm ở khoảng cao.",
    priceFactors: ["Độ dày và số màu vân", "Yêu cầu đối xứng", "Độ bóng hoàn thiện"],
    notes: [
      "Ưu tiên trong nhà hoặc nơi có mái che, phủ bóng ngoài nắng nhanh mờ.",
      "Góc đèn rọi sát tường sẽ làm lộ gợn, nên chốt đèn trước khi làm nền.",
      "Không lau bằng chất tẩy axit.",
    ],
    faqs: [
      { q: "Vân vẽ tay có giống nhau giữa các mảng không?", a: "Cùng tông, cùng nhịp nhưng không lặp y hệt, giống đá thật. Nếu cần hai mảng đối xứng, thợ vẽ theo đường trục đã chốt." },
      { q: "Có làm được trên tủ, tấm MDF không?", a: "Được với tấm chống ẩm đã xử lý mối nối. Tấm co ngót dễ nứt chân chim tại khe, nên cần băng lưới và bả nối trước." },
    ],
    related: ["/son-gia-da-quan-cafe-showroom", "/son-gia-da-biet-thu"],
  },
  "/son-gia-da-hat": {
    path: "/son-gia-da-hat",
    crumb: "Đá hạt",
    title: "Sơn giả đá hạt ngoại thất và nội thất | songiada.com",
    description:
      "Sơn đá hạt phun cho tường, cột, cổng: bền màu, che khuyết điểm tốt. Thi công 400.000 đến 600.000 đ/m², bảo hành 3 năm.",
    h1: "Sơn giả đá hạt",
    answer:
      "Sơn giả đá hạt là hỗn hợp hạt đá tự nhiên hoặc hạt màu trong nhựa acrylic, phun thành lớp sần nhìn như đá granite, sa thạch. Loại này che khuyết điểm tốt, bền ngoài trời, giá thi công 400.000 đến 600.000 đ/m².",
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
      { name: "Phun hạt hai lượt", text: "Súng phễu, giữ khoảng cách đều để mật độ hạt không loang." },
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
      { q: "Đá hạt có bám bụi không?", a: "Bề mặt sần giữ bụi nhiều hơn mặt bóng. Lớp phủ giúp nước mưa rửa trôi phần lớn, tường sát đường nên xịt rửa mỗi năm." },
      { q: "Đá hạt khác giả granite ở đâu?", a: "Giả granite là một kiểu đá hạt dùng hạt nhiều màu có đốm đen, trắng mô phỏng mica và thạch anh, thường kẻ joint khổ lớn." },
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
    gallery: [IMG.cafe, IMG.showroom, IMG.beTong],
    traits: [
      { name: "Nền cho sản phẩm", text: "Tông đá ấm, ít bóng giúp hàng hóa nổi và ảnh chụp không lóa." },
      { name: "Nhẹ cho nhà thuê", text: "Không khoan neo đá tấm, trả mặt bằng đỡ tốn." },
      { name: "Kịp tiến độ", text: "Sơn gốc nước mùi nhẹ, sắp lịch theo giờ đóng cửa." },
    ],
    steps: [
      { name: "Xem concept", text: "Làm theo moodboard của thiết kế, đề xuất mã đá gần nhất." },
      { name: "Mẫu dưới đèn thật", text: "Đèn vàng làm đổi màu đá, nên duyệt mẫu ngay tại mặt bằng." },
      { name: "Thi công theo ca", text: "Che sàn, đồ nội thất, chia khu để không chặn các tổ khác." },
      { name: "Bàn giao kèm hướng dẫn", text: "Cách lau, cách dặm khi xe đẩy, ghế va vào tường." },
    ],
    priceNote: "Diện tích nhỏ, thi công đêm thường ở khoảng trên.",
    priceFactors: ["Giờ thi công cho phép", "Kết hợp logo, chữ nổi", "Tường thạch cao hay tường xây"],
    notes: [
      "Quầy bar chỉ nên làm mặt đứng, mặt bàn chịu nước và cà phê nên dùng đá thật hoặc vật liệu chuyên dụng.",
      "Tường thạch cao cần xử lý mối nối trước để tránh nứt.",
      "Chừa thời gian khô hẳn trước khi kê đồ sát tường.",
    ],
    faqs: [
      { q: "Quán đang mở cửa thi công được không?", a: "Được nếu chia khu và làm ngoài giờ. Sơn gốc nước ít mùi, nhưng công đoạn chà nhám nên làm khi không có khách." },
      { q: "Cần đặt lịch trước bao lâu?", a: "Nên liên hệ sớm để kịp khảo sát và duyệt mẫu. Mẫu chốt xong thì lịch thi công mới chính xác." },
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
      { name: "Trọng lượng", text: "Lớp sơn đá chỉ vài kg mỗi m². Đá ốp dày 2 cm nặng khoảng 50 đến 60 kg/m²." },
      { name: "Mối nối", text: "Sơn chia joint tùy ý. Đá tấm có mối nối thật, dễ thấm và ố nếu chít kém." },
      { name: "Va đập", text: "Đá thật chịu va đập tốt hơn hẳn. Sơn giả đá trầy thì dặm lại được tại chỗ." },
    ],
    steps: [
      { name: "Liệt kê vị trí", text: "Tách mảng chịu va chạm và mảng chỉ để ngắm." },
      { name: "Phối vật liệu", text: "Đá thật cho bậc tam cấp, sơn giả đá cùng tông cho tường phía trên." },
      { name: "So mẫu cạnh nhau", text: "Đặt tấm sơn sát viên đá thật để khớp màu." },
      { name: "Chốt ngân sách", text: "Tính riêng từng vật liệu, tránh đội giá vì ốp toàn bộ." },
    ],
    priceNote: "Sơn giả đá 400.000 đến 600.000 đ/m². Đá ốp tự nhiên thường cao hơn nhiều, tùy loại đá và công ốp.",
    priceFactors: ["Loại đá đem so sánh", "Chi phí gia cố kết cấu", "Công cắt ghép góc cạnh"],
    notes: [
      "Ốp đá mặt tiền cao tầng cần neo cơ khí, không chỉ dán vữa.",
      "Sơn giả đá không che được tường kết cấu đang nứt động.",
      "Phối hai vật liệu nên có rãnh phân cách để không so lệch màu.",
    ],
    faqs: [
      { q: "Nhìn gần có phân biệt được không?", a: "Chạm tay và soi mối nối thì người trong nghề nhận ra. Ở khoảng cách từ sân, vỉa hè, bề mặt làm đúng rất khó phân biệt." },
      { q: "Có phối đá thật và sơn giả đá trên cùng mặt tiền được không?", a: "Được và nên làm: đá thật ở chân tường, sơn giả đá cùng tông ở trên. Vừa bền chỗ va chạm vừa đỡ chi phí." },
    ],
    related: ["/son-gia-da-hat", "/son-gia-da-mat-tien"],
  },
};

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
    name: "Giả granite",
    img: IMG.mauGranite,
    text: "Đốm mica nhiều màu, kẻ joint khổ lớn. Hợp chân đế biệt thự, nhà phố.",
    to: "/son-gia-da-mat-tien" as const,
  },
  {
    name: "Terrazzo",
    img: IMG.mauTerrazzo,
    text: "Mảnh đá lớn nhỏ trên nền sáng. Hợp quán cafe, showroom, tường trang trí.",
    to: "/son-gia-da-quan-cafe-showroom" as const,
  },
];

export const PROCESS_STEPS = [
  { name: "Khảo sát", text: "Đo mảng tường, kiểm tra ẩm, nứt, hướng nắng ngay tại công trình." },
  { name: "Tư vấn và duyệt mẫu", text: "Phun tấm mẫu theo màu, cỡ hạt. Bạn chốt mẫu ngoài ánh sáng thật." },
  { name: "Báo giá", text: "Tách từng lớp vật tư, nhân công, giàn giáo và lịch thi công." },
  { name: "Thi công", text: "Che chắn, xử lý nền, lót, tạo đá, phủ. Ảnh tiến độ gửi qua Zalo." },
  { name: "Nghiệm thu, bảo hành", text: "Đối chiếu mẫu đã duyệt, dặm lỗi, bàn giao và bảo hành 3 năm." },
];
