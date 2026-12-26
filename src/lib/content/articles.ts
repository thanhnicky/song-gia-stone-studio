import { IMG, type Img } from "@/lib/images";
import type { SiloPath } from "@/lib/site";

export type Article = {
  slug: string;
  title: string;
  question: string;
  answer: string;
  image: Img;
  sections: { heading: string; body: string[] }[];
  related: SiloPath;
};

export const ARTICLES: Article[] = [
  {
    slug: "son-gia-da-co-ben-mua-nang",
    title: "Sơn giả đá có bền với mưa nắng không?",
    question: "Độ bền ngoài trời",
    answer:
      "Có, khi nền tường khô, được chống thấm và lót kháng kiềm đúng cách. Phần lớn lỗi bong phồng đến từ nước phía sau lớp sơn chứ không phải do nắng mưa bên ngoài.",
    image: IMG.cong,
    related: "/son-gia-da-hat",
    sections: [
      {
        heading: "Cái gì làm lớp đá hỏng",
        body: [
          "Ba nguyên nhân hay gặp: tường mới tô chưa đủ khô, chân tường ngấm ngược và mái, máng xối đổ nước thẳng lên mặt tường. Lớp đá kín hơn sơn thường nên hơi ẩm bị giữ lại sẽ đẩy phồng.",
          "Trước khi báo giá, thợ nên đo ẩm và hỏi lịch sử thấm. Một công trình bỏ qua bước này có thể đẹp lúc bàn giao rồi phồng ngay mùa mưa đầu.",
        ],
      },
      {
        heading: "Làm sao để bền hơn",
        body: [
          "Chờ tường khô, lót kháng kiềm đủ lượt, dùng phủ ngoại thất có chống UV. Gờ cửa sổ, nóc tường rào cần có độ dốc thoát nước.",
          "Sau mỗi mùa mưa, đi một vòng kiểm tra chân tường và khe tiếp giáp cửa. Sửa nhỏ sớm rẻ hơn nhiều so với cạo cả mảng.",
        ],
      },
    ],
  },
  {
    slug: "tuoi-tho-son-gia-da",
    title: "Tuổi thọ của sơn giả đá là bao lâu?",
    question: "Tuổi thọ",
    answer:
      "Tuổi thọ phụ thuộc hệ vật liệu, vị trí và cách xử lý nền. songiada.com bảo hành 3 năm sau nghiệm thu; lớp đá được chăm sóc đúng cách thường dùng lâu hơn thời hạn bảo hành.",
    image: IMG.bietThu,
    related: "/son-gia-da-biet-thu",
    sections: [
      {
        heading: "Vị trí quyết định nhiều",
        body: [
          "Tường trong nhà ít chịu nước và nắng nên bền lâu nhất. Mặt hướng Tây, tường sát đường, chân tường sân vườn chịu khắc nghiệt hơn.",
        ],
      },
      {
        heading: "Bảo hành gồm gì",
        body: [
          "Bảo hành 3 năm áp dụng cho lỗi thi công như bong tróc, phồng rộp do lớp hoàn thiện. Hư hại do nứt kết cấu, ngập thấm từ bên ngoài hoặc va đập được xem xét riêng.",
        ],
      },
    ],
  },
  {
    slug: "cach-chon-mau-son-gia-da",
    title: "Cách chọn màu sơn giả đá cho mặt tiền",
    question: "Chọn màu",
    answer:
      "Chọn màu theo mái, cửa và hướng nắng, rồi duyệt mẫu khổ lớn ngoài trời. Màu trên catalogue nhỏ luôn khác màu trên mảng tường vài chục mét vuông.",
    image: IMG.nhaPho,
    related: "/son-gia-da-mat-tien",
    sections: [
      {
        heading: "Đi từ vật liệu đã có",
        body: [
          "Mái ngói nâu đỏ hợp be, kem ấm. Cửa nhôm đen, mái bằng hợp xám đá, ghi trung tính. Gỗ và cây xanh nổi nhất trên nền đá hạt màu cát.",
        ],
      },
      {
        heading: "Mẫu khổ lớn",
        body: [
          "Đặt tấm mẫu đứng tại vị trí thật, xem lúc sáng sớm và giữa trưa, nhìn từ cổng chứ đừng chỉ nhìn sát mặt. Màu đậm hơn một tông thường giữ được dáng khối dưới nắng gắt.",
        ],
      },
    ],
  },
  {
    slug: "bao-duong-son-gia-da",
    title: "Bảo dưỡng tường sơn giả đá đúng cách",
    question: "Bảo dưỡng",
    answer:
      "Rửa bằng nước áp lực vừa phải mỗi năm, dùng chổi mềm và xà phòng trung tính. Không dùng axit, dung môi mạnh hay bàn chải sắt trên lớp phủ.",
    image: IMG.tho,
    related: "/son-gia-da-hat",
    sections: [
      {
        heading: "Lịch chăm sóc gợi ý",
        body: [
          "Cuối mùa mưa: kiểm tra chân tường, khe cửa, nóc tường rào. Trước Tết: xịt rửa mặt tiền, lau mảng trong nhà bằng khăn ẩm.",
        ],
      },
      {
        heading: "Khi bị trầy, mẻ",
        body: [
          "Gọi thợ dặm bằng vật liệu cùng lô. Nên giữ lại một hộp nhỏ sau thi công, đậy kín, ghi rõ mã màu.",
        ],
      },
    ],
  },
  {
    slug: "son-gia-da-va-da-that",
    title: "Sơn giả đá khác đá thật ở điểm nào?",
    question: "So với đá thật",
    answer:
      "Sơn giả đá nhẹ, ít mối nối và rẻ hơn; đá thật chịu va đập, mài mòn tốt hơn và có độ sâu vân tự nhiên. Tường và cột hợp sơn giả đá, sàn và bậc thang hợp đá thật.",
    image: IMG.soSanh,
    related: "/son-gia-da-va-op-da-tu-nhien",
    sections: [
      {
        heading: "Nhìn từ xa và nhìn gần",
        body: [
          "Từ vỉa hè, mảng đá hạt kẻ joint đúng tỷ lệ rất giống đá ốp. Chạm tay sẽ thấy đá thật mát và đặc hơn.",
        ],
      },
      {
        heading: "Phối hai vật liệu",
        body: [
          "Nhiều công trình dùng đá thật cho tam cấp, chân tường và sơn giả đá cùng tông cho phần trên, vừa bền vừa hợp ngân sách.",
        ],
      },
    ],
  },
  {
    slug: "bao-gia-son-gia-da-theo-m2",
    title: "Báo giá sơn giả đá tính theo m² thế nào?",
    question: "Cách tính giá",
    answer:
      "Lấy diện tích bề mặt thực cần sơn nhân đơn giá 400.000 đến 600.000 đ/m². Cửa kính lớn được trừ, phào chỉ và cột tính theo diện tích triển khai.",
    image: IMG.mauDaHat,
    related: "/son-gia-da-mat-tien",
    sections: [
      {
        heading: "Đo đúng để không lệch dự toán",
        body: [
          "Đo chiều rộng nhân chiều cao từng mảng, trừ cửa lớn. Cột tròn, gờ phào cộng thêm phần mặt bên. Thợ khảo sát sẽ đo lại và chốt khối lượng trong hợp đồng.",
        ],
      },
      {
        heading: "Đọc báo giá",
        body: [
          "Một báo giá rõ cần ghi: hãng vật tư, số lớp, diện tích, giàn giáo, thời gian và điều kiện bảo hành. Giá quá rẻ thường bỏ bớt lớp lót.",
        ],
      },
    ],
  },
  {
    slug: "kinh-nghiem-5-nam-thi-cong-son-gia-da",
    title: "Kinh nghiệm 5 năm thi công sơn giả đá - Những bài học thực tế",
    question: "Bài học từ 150+ công trình",
    answer:
      "songiada.com đã thi công hơn 150 công trình với 10.000+ m² bề mặt trong 5 năm làm nghề. Từ các công trình biệt thự, nhà phố đến quán cafe, showroom, chúng tôi rút ra 5 bài học quan trọng giúp khách hàng tránh rủi ro và có kết quả tốt nhất.",
    image: IMG.bietThu,
    related: "/son-gia-da-biet-thu",
    sections: [
      {
        heading: "Bài học 1: Xử lý nền quan trọng hơn vẻ đẹp",
        body: [
          "80% vấn đề bong tróc, phồng rộp đến từ nền tường chứ không phải lớp sơn bên ngoài. Tường mới tô chưa đủ 28 ngày, tường cũ thấm, chân tường ngấm ngược đều là nguồn nước đẩy lớp đá phồng sau mùa mưa.",
          "songiada.com luôn đo ẩm trước khi báo giá. Nếu tường ẩm, phải xử lý chống thấm và chờ khô đủ thời gian. Chi phí xử lý nền có thể cao hơn dự kiến, nhưng không xử lý thì lớp đá sẽ không bền dù dùng vật tư đắt tiền.",
          "Một công trình ở Hóc Môn năm 2022: chủ nhà muốn tiết kiệm, bỏ qua chống thấm chân tường. Kết quả sau 6 tháng, vạch chân tường ố đen, lớp đá phồng lên 30cm. Phải cạo làm lại, chi phí gấp đôi lần đầu.",
        ],
      },
      {
        heading: "Bài học 2: Mẫu thực tế quan trọng hơn catalogue",
        body: [
          "Màu trên catalogue nhỏ luôn khác màu trên mảng tường vài chục mét vuông. Hạt đá nhìn trong hình không giống hạt nhìn dưới nắng thật. Hơn nữa, catalogue hiển thị dưới ánh sáng studio, trong khi công trình của bạn chịu nắng gắt của TP.HCM.",
          "songiada.com luôn phun mẫu khổ lớn (tối thiểu 60cm x 60cm) tại vị trí thật. Khách hàng xem mẫu lúc sáng sớm, giữa trưa và chiều tối. Chỉ khi khách hàng duyệt mẫu, chúng tôi mới phun đại trà.",
          "Có khách ở Quận 12 năm 2023: chọn màu granite xám nhạt từ catalogue, nhưng khi phun thực tế dưới nắng, màu quá nhạt không thấy vân. Phải làm lại mẫu đậm hơn một tông. Nếu không duyệt mẫu tại công trình, lãng phí sẽ rất lớn.",
        ],
      },
      {
        heading: "Bài học 3: Joint quyết định thẩm mỹ toàn bộ",
        body: [
          "Joint không thẳng, lệch nhịp làm mặt tiền mất cân đối. Joint thẳng nhưng cỡ ô không tỷ lệ với cửa, ban công cũng làm mặt tiền rối mắt. Sự đẹp của sơn giả đá nằm ở cách chia joint.",
          "songiada.com luôn vẽ bản vẽ chia joint lên ảnh mặt tiền trước khi thi công. Chúng tôi lấy dấu tại góc, quanh cửa, chia ô theo nhịp kiến trúc. Chủ nhà hình dung được kết quả trước khi chúng tôi bắt đầu.",
          "Công trình nhà phố 4 tầng ở Gò Vấp năm 2024: chủ nhà yêu cầu joint nhỏ như đá thật, nhưng mặt tiền hẹp 3m, joint nhỏ làm rối. Chúng tôi tư vấn joint cỡ 60cm, kết quả mặt tiền cân và đẹp hơn rất nhiều.",
        ],
      },
      {
        heading: "Bài học 4: Giao tiếp với khách hàng là key",
        body: [
          "Nhiều nhà thầu chỉ quan tâm giá rẻ để ký hợp đồng, nhưng không lắng nghe nhu cầu thật của khách hàng. Khách hàng muốn chất đá granite nhưng ngân sách chỉ đủ đá hạt, nhà thầu vẫn báo granite để lấy hợp đồng, sau đó dùng vật tư rẻ.",
          "songiada.com luôn tư vấn giải pháp phù hợp ngân sách. Nếu ngân sách hạn chế, chúng tôi đề xuất đá hạt nhưng xử lý tốt để vẫn đẹp. Nếu khách muốn vân cẩm thạch bookmatch, chúng tôi báo giá thực tế không hứa hẹn quá.",
          "Khách biệt thự ở Tân Bình năm 2023: ngân sách 200 triệu cho mặt tiền, muốn cẩm thạch vẽ tay. Chúng tôi tư vấn granite kèm joint khối, giá 150 triệu nhưng vẫn đẹp và bền hơn. Khách đồng ý và rất hài lòng với kết quả.",
        ],
      },
      {
        heading: "Bài học 5: Bảo trì sau bàn giao quan trọng như thi công",
        body: [
          "Nhiều nhà thầu bàn giao xong là hết trách nhiệm. Nhưng sơn giả đá cần chăm sóc để bền lâu. Rửa mặt tiền mỗi năm, kiểm tra chân tường sau mùa mưa, dặm nhỏ khi bị trầy va giúp lớp đá dùng lâu hơn thời hạn bảo hành.",
          "songiada.com hướng dẫn khách hàng cách bảo dưỡng sau bàn giao. Chúng tôi giữ lại một ít vật tư cùng lô để dặm vá khi cần. Chúng tôi cũng gọi điện kiểm tra sau 6 tháng và 1 năm.",
          "Công trình quán cafe ở Quận 12 năm 2022: sau bàn giao, quán không rửa mặt tiền trong 2 năm, bụi bẩn bám khiến màu đá tối đi. Chúng tôi đến tư vấn rửa, mặt tiền sáng lại như mới. Bài học: hướng dẫn bảo trì là trách nhiệm của nhà thầu.",
        ],
      },
    ],
  },
];
