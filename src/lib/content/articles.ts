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
  intent: "tofu" | "mofu" | "bofu";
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
    intent: "mofu",
    sections: [
      {
        heading: "Nắng và mưa tác động lên lớp đá giả như thế nào",
        body: [
          "Nắng gắt ở TP.HCM chủ yếu tấn công lớp liên kết và màu sắc. Tia UV làm nhựa acrylic trong lớp tạo đá xuống cấp dần, màu phai hoặc ngả vàng sau nhiều năm nếu dùng hệ sơn nội thất. Mưa thì ít gây hại trực tiếp — vấn đề nằm ở chỗ nước len vào khe hở, chân tường rồi bị giữ lại bên trong lớp hoàn thiện.",
          "Sơn giả đá ngoại thất đúng chuẩn được thiết kế để thoát hơi nước ở mức nhất định. Nhưng nếu phía sau lớp sơn là tường ẩm hoặc có nguồn nước ngấm liên tục, hơi ẩm đó không thoát được và sẽ đẩy lớp đá phồng lên từ bên trong. Đây là cơ chế hỏng phổ biến nhất mà khách hàng thường hiểu nhầm là 'sơn không chịu nắng mưa'.",
        ],
      },
      {
        heading: "Ba nguyên nhân làm lớp đá hỏng sớm",
        body: [
          "Thứ nhất, tường mới tô chưa đủ khô. Vữa xi măng cần tối thiểu 28 ngày để đạt độ ẩm cho phép; thi công sớm trên nền ẩm là đặt nền móng cho lỗi phồng sau này.",
          "Thứ hai, chân tường và tường rào ngấm nước ngược từ đất hoặc sân. Nước ngầm đi lên theo mao quản của vữa, mang theo muối và làm lớp lót mất bám.",
          "Thứ ba, nước từ mái, máng xối hoặc lan can đổ thẳng lên mặt tường. Vị trí tiếp giáp này cần có độ dốc thoát nước và lớp chặn nước riêng, không thể xử lý chung với mặt tường.",
        ],
      },
      {
        heading: "Xử lý nền quyết định phần lớn độ bền",
        body: [
          "Một công trình bền bắt đầu từ khâu khảo sát: đo độ ẩm tường, kiểm tra vết nứt, hỏi lịch sử thấm. Theo chuẩn kỹ thuật của các hãng vật liệu lớn, nền chỉ đạt khi độ ẩm dưới 18%, pH dưới 10 và vữa mới đã khô tối thiểu 28 ngày. Tường chưa đạt phải xử lý chống thấm và chờ khô lại — bỏ qua bước này thì dù dùng vật tư cao cấp đến đâu, lớp đá vẫn sẽ phồng.",
          "Lớp lót kháng kiềm là lớp 'lá chắn' giữa nền xi măng kiềm tính và lớp sơn đá. Xi măng có pH cao, nếu sơn phủ trực tiếp lên sẽ bị ăn mòn từ bên dưới trong vài năm. Lót đủ lượt đúng tỷ lệ giúp lớp hoàn thiện bám chắc và không bị kiềm hóa.",
          "Điều kiện thi công cũng là một phần của 'nền': không phun khi độ ẩm không khí trên 85%, không làm trước đợt mưa dự báo, và bề mặt hoàn thiện phải tránh nước trong 8 giờ đầu. Nhiều lỗi 'không hiểu sao hỏng' thực ra bắt nguồn từ việc phun lên nền đúng chuẩn nhưng vào ngày thời tiết sai.",
        ],
      },
      {
        heading: "Lớp phủ ngoài trời cần những gì",
        body: [
          "Phủ ngoại thất phải có chống UV, chống kiềm và khả năng chịu được chu kỳ nóng ẩm của khí hậu Việt Nam. Độ bóng cũng quan trọng: mặt tiền hướng Tây nắng gắt nên chọn độ bóng vừa phải, tránh bóng quá cao gây chói và lộ rõ vết bẩn.",
          "Với tường rào, chân tường sân vườn tiếp xúc đất ẩm thường xuyên, nên kết thúc lớp đá cách mặt đất một khoảng nhất định và có chân tường chống thấm riêng phía dưới.",
        ],
      },
      {
        heading: "Dấu hiệu cần xử lý sớm",
        body: [
          "Đi kiểm tra mỗi cuối mùa mưa: mảng đá phồng nhẹ gần chân tường, vệt ố đen lan dọc gờ cửa sổ, rêu mốc xuất hiện ở mặt hướng Bắc. Phát hiện sớm chỉ cần dặm vá cục bộ; để lâu sẽ phải cạo cả mảng làm lại.",
          "Nếu lớp đá đã phồng thành túi khí lớn hoặc bong từng mảng, cần cạo bỏ phần hỏng, xử lý lại nền tại chỗ rồi phun dặm cùng lô vật tư. Vì vậy sau thi công nên giữ lại một ít vật tư cùng mã màu để dặm khi cần.",
        ],
      },
      {
        heading: "Bảo hành áp dụng cho lỗi thi công",
        body: [
          "Bảo hành 3 năm của songiada.com áp dụng cho lỗi do thi công như bong tróc, phồng rộp khi nền đã được xử lý đúng quy trình. Hư hại do nứt kết cấu, nguồn nước mới phát sinh hoặc va đập được xem xét riêng theo từng trường hợp.",
          "Đây là lý do bước khảo sát ban đầu quan trọng: hai công trình nhìn giống nhau bên ngoài nhưng một cái nền khô một cái nền ẩm sẽ có tuổi thọ rất khác nhau.",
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
    intent: "mofu",
    sections: [
      {
        heading: "Tuổi thọ không có con số cố định",
        body: [
          "Câu hỏi 'sơn giả đá dùng được bao lâu' không có một đáp án duy nhất vì tuổi thọ là tích của nhiều yếu tố: chất lượng vật tư, kỹ thuật xử lý nền, vị trí công trình, hướng nắng và tần suất bảo dưỡng. Hai công trình cùng diện tích, cùng loại đá nhưng ở hai vị trí khác nhau có thể chênh nhau nhiều năm sử dụng.",
          "Thay vì hỏi con số tuyệt đối, nên hỏi: hệ vật liệu dùng là gì, nền được xử lý thế nào, và sau bàn giao có được bảo dưỡng không. Ba yếu tố này quyết định trực tiếp tuổi thọ thực tế.",
        ],
      },
      {
        heading: "Vị trí công trình ảnh hưởng lớn nhất",
        body: [
          "Tường trong nhà ít chịu nước và nắng trực tiếp nên là vị trí 'dễ' nhất — lớp đá có thể giữ đẹp rất lâu. Ngược lại, mặt tiền hướng Tây nắng gắt, tường rào sát đất ẩm, chân tường sân vườn là những vị trí khắc nghiệt cần vật tư ngoại thất và xử lý nền kỹ hơn.",
          "Khu vực sát đường lớn còn chịu thêm bụi, khói xe và đôi khi va quệt nhẹ. Những mặt này nên chọn tông màu trung tính, hạt đá cỡ vừa để bụi bẩn ít lộ và dễ rửa.",
        ],
      },
      {
        heading: "Vật liệu và số lớp hoàn thiện",
        body: [
          "Hệ sơn giả đá gồm nhiều lớp: lót kháng kiềm, sơn nền màu, lớp tạo đá (hạt + keo dính) và lớp phủ bảo vệ. Số lớp phủ và chất lượng lớp phủ quyết định khả năng chống UV, chống nước và độ bóng giữ được bao lâu. Thi công đủ lớp đúng tỷ lệ giúp lớp đá 'thở' tốt, ít phồng hơn.",
          "Theo tài liệu kỹ thuật của các hãng vật liệu lớn, định mức chuẩn cho lớp tạo đá khoảng 1,5-2 kg/m², màng sơn khô mỗi lớp chỉ dày 0,4-0,7mm. Tuổi thọ thiết kế được các hãng công bố thường ở mức 10-15 năm cho ngoại thất và cao hơn cho nội thất — với điều kiện nền đạt chuẩn và được bảo trì đúng. Đây là con số tham chiếu vật liệu, khác với thời hạn bảo hành thi công của nhà thầu.",
          "Đá hạt chịu va quệt nhẹ tốt hơn vân cẩm thạch vẽ tay vì bề mặt hạt có độ nhám tự nhiên. Ngược lại, vân vẽ tay mịn đẹp nhưng dễ lộ vết trầy nếu bị cọ mạnh — phù hợp vị trí ít tiếp xúc.",
        ],
      },
      {
        heading: "Bảo dưỡng định kỳ kéo dài tuổi thọ",
        body: [
          "Lớp đá ngoại thất cần được rửa định kỳ để bụi bẩn không bám lâu thành mảng ố. Cuối mỗi mùa mưa nên đi một vòng kiểm tra chân tường, khe cửa và nóc tường rào. Những vết trầy nhỏ nên dặm sớm bằng vật tư cùng lô thay vì để bẩn tích lũy.",
          "Một công trình được rửa và kiểm tra đều đặn thường giữ màu đẹp lâu hơn đáng kể so với công trình 'mặc kệ'. Đây là chi phí nhỏ so với chi phí làm lại.",
        ],
      },
      {
        heading: "Bảo hành 3 năm nghĩa là gì",
        body: [
          "Bảo hành 3 năm sau nghiệm thu áp dụng cho các lỗi do thi công: bong tróc, phồng rộp khi nền đã xử lý đúng quy trình. Nó không có nghĩa lớp đá 'được bảo đảm đẹp 3 năm trong mọi điều kiện' — nước ngầm mới, nứt kết cấu hay va đập mạnh nằm ngoài phạm vi.",
          "Điều khoản này cần được hiểu đúng khi ký hợp đồng: bảo hành là cam kết về chất lượng thi công, còn tuổi thọ tổng thể còn phụ thuộc điều kiện sử dụng và bảo trì của chủ nhà.",
        ],
      },
      {
        heading: "Khi nào nên làm lại",
        body: [
          "Nếu lớp đá đã phồng thành túi khí diện rộng, bong từng mảng lớn hoặc bạc màu toàn bộ do dùng nhầm sơn nội thất — đó là lúc cần khảo sát lại và xử lý theo từng vùng, không nên vá chắp. Một số trường hợp chỉ cần cạo phần hỏng, xử lý nền cục bộ rồi phun dặm cùng tông màu.",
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
    intent: "tofu",
    sections: [
      {
        heading: "Bắt đầu từ vật liệu đã có trên nhà",
        body: [
          "Mặt tiền đẹp là mặt tiền hài hòa với mái, cửa, ban công và sơn tường hiện có — không phải mặt tiền 'đẹp nhất' theo ý thích cá nhân. Mái ngói nâu đỏ hợp các tông be, kem ấm; cửa nhôm đen và mái bằng thường đi với xám đá, ghi trung tính; tường gỗ và nhiều cây xanh nổi bật nhất trên nền đá hạt màu cát.",
          "Nếu nhà có nhiều vật liệu khác nhau (gạch, đá chân tường, kim loại), nên chọn tông đá trung tính làm nền để các vật liệu kia làm điểm nhấn thay vì cạnh tranh nhau.",
        ],
      },
      {
        heading: "Hướng nắng làm màu thay đổi",
        body: [
          "Cùng một mã màu, mặt hướng Đông sáng sớm sẽ trông sáng và mát hơn, mặt hướng Tây nắng chiều sẽ ngả vàng và đậm hơn. Mặt hướng Bắc ít nắng nên màu có xu hướng xám và lạnh hơn.",
          "Quy tắc thực tế: tông màu đậm hơn khoảng một nấc so với mẫu nhìn trong catalogue sẽ giữ được dáng khối đẹp dưới nắng gắt TP.HCM. Màu quá nhạt trên diện tích lớn dễ bị 'cháy' và nhìn nhạt nhòa.",
        ],
      },
      {
        heading: "Mẫu khổ lớn tại công trình là bắt buộc",
        body: [
          "Màu trên catalogue hoặc trên tấm mẫu nhỏ luôn khác màu trên mảng tường thực tế vài chục mét vuông. Hạt đá cũng khác: nhìn trong hình không giống nhìn dưới nắng thật, và mỗi góc nhìn cho cảm giác cỡ hạt khác nhau.",
          "Cách duyệt mẫu đúng: phun tấm mẫu tối thiểu 60x60cm đặt tại vị trí thật (hoặc sát vị trí), xem lúc sáng sớm, giữa trưa và chiều tối, và nhìn từ khoảng cách của người đi đường chứ không chỉ nhìn sát mặt. Chỉ chốt mẫu khi đã xem dưới ánh sáng thật.",
        ],
      },
      {
        heading: "Cỡ hạt và vân ảnh hưởng cảm giác diện tích",
        body: [
          "Hạt cỡ nhỏ, vân mịn làm mảng tường trông rộng và sang hơn — phù hợp biệt thự, nhà phố hiện đại. Hạt cỡ lớn, vân đậm tạo cảm giác khối và thô ráp — hợp tường rào, chân tường, phong cách công nghiệp hoặc biệt thự vườn.",
          "Mặt tiền hẹp nên tránh hạt quá to vì mắt bị rối; mặt tiền rộng và cao có thể chịu được hạt lớn tạo điểm nhấn.",
        ],
      },
      {
        heading: "Phối nhiều loại đá trong một công trình",
        body: [
          "Nhiều công trình đẹp dùng 2-3 loại đá khác nhau cho các vai trò khác nhau: đá hạt cho mảng tường lớn chịu nắng, cẩm thạch cho sảnh và vách điểm nhấn, hoa cương cho chân đế hoặc trụ cổng. Điều kiện là các tông màu phải cùng 'họ' — cùng nền be-xám-nâu hoặc cùng nền trắng-xám.",
          "Tránh phối hai loại đá có tông quá khác nhau trên cùng một mặt phẳng, ví dụ đá hạt nâu đậm cạnh cẩm thạch trắng tinh — sẽ rối và thiếu chuyên nghiệp.",
        ],
      },
      {
        heading: "Những lỗi chọn màu thường gặp",
        body: [
          "Chọn theo ảnh đẹp trên mạng mà không xem mẫu thực tế; chọn màu quá nhạt cho mặt hướng Tây; phối quá nhiều loại đá trong một mặt tiền; và quan trọng nhất — chốt màu qua điện thoại mà không duyệt mẫu tại công trình. Cả bốn đều dẫn đến kết quả 'không như mong đợi' sau khi thi công xong.",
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
    intent: "mofu",
    sections: [
      {
        heading: "Vì sao cần bảo dưỡng định kỳ",
        body: [
          "Lớp đá giả không 'một lần là xong mãi mãi' — bụi, khói xe, nước mưa và rêu mốc tích lũy theo năm sẽ làm màu tối đi và bề mặt mất độ bóng. Bảo dưỡng đúng cách không phải để lớp đá 'mới lại' mà để giữ được màu và độ bền đã đầu tư ban đầu.",
          "Ngược lại, dùng sai hóa chất tẩy rửa có thể phá hỏng lớp phủ nhanh hơn cả không vệ sinh — vì vậy biết cách rửa đúng quan trọng không kém biết khi nào cần rửa.",
        ],
      },
      {
        heading: "Cách rửa bề mặt an toàn",
        body: [
          "Dùng vòi xịt áp lực vừa phải từ trên xuống, khoảng cách 30-50cm. Chổi lông mềm hoặc chổi nylon cho vết bẩn bám; xà phòng trung tính pha loãng cho vết dầu mỡ. Tránh tuyệt đối: axit tẩy, dung môi mạnh (acetone, thinner), bàn chải sắt và vòi áp lực quá gần — tất cả đều làm hỏng lớp phủ bảo vệ.",
          "Với mảng trong nhà như sảnh, vách tivi: khăn ẩm hoặc khăn microfiber là đủ. Không cần hóa chất, chỉ cần lau bụi định kỳ.",
        ],
      },
      {
        heading: "Lịch chăm sóc theo mùa",
        body: [
          "Cuối mùa mưa (khoảng tháng 11-12): đi một vòng kiểm tra chân tường, khe tiếp giáp cửa, nóc tường rào — tìm vết ố, phồng nhẹ, rêu mốc. Đây là thời điểm nước ngầm hoạt động mạnh nhất nên dễ phát hiện vấn đề.",
          "Trước Tết hoặc đầu mùa nắng: rửa mặt tiền một lần để đón năm mới và loại bỏ bụi tích lũy mùa mưa. Mảng trong nhà lau bụi định kỳ 1-2 tháng một lần.",
          "Sau vài năm sử dụng, nếu bề mặt bớt bóng hoặc hơi xỉn màu nhẹ (không phải lỗi bám dính), có thể phủ lại một lớp keo bảo vệ để làm mới — đây là cách 'trẻ hóa' bề mặt rẻ hơn nhiều so với phun lại lớp đá, và là lý do nên giữ lại thông tin vật tư đã dùng.",
        ],
      },
      {
        heading: "Xử lý rêu mốc và vết bẩn cứng đầu",
        body: [
          "Rêu mốc thường xuất hiện ở mặt hướng Bắc, chân tường hoặc vị trí ít nắng. Có thể dùng dung dịch nước javel loãng (1 phần javel 10 phần nước) xịt lên, để 10 phút rồi rửa lại bằng nước sạch. Không dùng javel nguyên chất vì sẽ ăn mòn lớp phủ.",
          "Vết dầu mỡ, vết bút dạ hoặc vết ố lâu năm: thử xà phòng trước, nếu không hết mới dùng dung dịch chuyên dụng cho sơn nước. Khi không chắc, nên hỏi đơn vị thi công ban đầu — họ biết loại vật tư đã dùng và sẽ tư vấn đúng.",
        ],
      },
      {
        heading: "Khi bị trầy, mẻ hoặc phồng nhẹ",
        body: [
          "Vết trầy nhỏ do va quệt: có thể dặm bằng vật tư cùng lô nếu đã giữ lại mẫu. Vết phồng nhỏ vài chục cm: cạo bỏ phần phồng, xử lý nền cục bộ, phun dặm tông màu gần nhất.",
          "Vết phồng diện rộng hoặc bong từng mảng lớn: cần khảo sát lại — có thể do nguồn nước mới phát sinh hoặc lỗi thi công cần xử lý triệt để. Tự ý vá nhiều lần sẽ tốn kém hơn xử lý đúng ngay từ đầu.",
        ],
      },
      {
        heading: "Những việc không nên tự làm",
        body: [
          "Không tự cạo lớp đá để 'làm lại cho sạch' nếu chưa xác định nguyên nhân — lớp dưới có thể vẫn tốt, cạo thừa sẽ tốn kém gấp đôi. Không sơn phủ thêm lớp mới lên lớp cũ vì độ bám kém và màu sẽ không đều. Không dùng hóa chất mạnh 'cho nhanh' — hậu quả phải làm lại toàn bộ mảng.",
          "Nguyên tắc: sửa nhỏ sớm và đúng kỹ thuật rẻ hơn nhiều so với sửa lớn sau. Khi nghi ngờ, nên gọi đơn vị thi công khảo sát trước khi tự xử lý.",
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
    intent: "tofu",
    sections: [
      {
        heading: "So sánh nhanh các tiêu chí chính",
        body: [
          "Về trọng lượng: sơn giả đá chỉ là lớp sơn trên tường, nặng vài kg/m² — không cần gia cố móng hay kết cấu. Đá ốp thật nặng 40-60kg/m² tùy loại, đòi hỏi khung chịu lực và gia cố riêng.",
          "Về chi phí: sơn giả đá khoảng 400.000-600.000 đ/m² đã gồm vật tư và thi công. Đá ốp tự nhiên dao động 1-3 triệu/m² tùy loại đá, chưa kể chi phí gia cố, vận chuyển và thi công ốp — tổng chi phí thường gấp 2-4 lần.",
          "Về thi công: sơn giả đá thi công nhanh, ít bụi, không cần cẩu hay thiết bị nặng. Đá ốp cần khung, keo, cắt đá tại công trình — chậm và phức tạp hơn nhiều.",
        ],
      },
      {
        heading: "Điểm sơn giả đá vượt trội",
        body: [
          "Nhẹ — không ảnh hưởng kết cấu, đặc biệt quan trọng với nhà cao tầng, nhà cũ không chịu được tải trọng thêm. Ít mối nối — đá ốp luôn có khe giữa các viên, sơn giả đá có thể kẻ joint theo ý muốn hoặc không kẻ.",
          "Chi phí thấp hơn nhiều, thi công nhanh, dễ sửa chữa cục bộ. Vân và màu đa dạng vì vẽ tay/phun được mọi kiểu, trong khi đá thật bị giới hạn theo loại đá có sẵn.",
        ],
      },
      {
        heading: "Điểm đá thật vẫn tốt hơn",
        body: [
          "Độ bền va đập và mài mòn: đá granite, marble tự nhiên chịu va quệt, mài mòn tốt hơn hẳn lớp sơn — phù hợp sàn, bậc thang, mặt bàn, khu vực xe cộ ra vào.",
          "Chiều sâu thẩm mỹ: vân đá tự nhiên có chiều sâu, mỗi tấm đá là duy nhất — sơn giả đá dù đạt 90-95% độ giống vẫn là lớp phủ bề mặt, không có 'ruột' như đá thật. Đây là lý do đá thật vẫn được ưa chuộng cho các công trình cao cấp cần sự độc bản.",
        ],
      },
      {
        heading: "Khi nào nên chọn sơn giả đá",
        body: [
          "Mặt tiền nhà phố, biệt thự cần thay đá ốp nhưng không muốn gia cố kết cấu. Tường rào, chân tường, cột trang trí — những vị trí ít chịu va đập. Công trình có ngân sách hạn chế nhưng vẫn muốn hiệu ứng đá. Và đặc biệt: khi cần hoàn thành nhanh mà không ảnh hưởng sinh hoạt.",
        ],
      },
      {
        heading: "Khi nào nên dùng đá thật",
        body: [
          "Sàn nhà, bậc thang, mặt bàn bếp, khu vực nhà xe — những bề mặt chịu va đập và mài mòn liên tục. Khu vực cần độ sâu thẩm mỹ tuyệt đối như mặt tiền biệt thự siêu sang. Và khi kết cấu đã được thiết kế để chịu tải trọng đá từ đầu.",
        ],
      },
      {
        heading: "Phối hợp hai vật liệu là xu hướng",
        body: [
          "Nhiều công trình hiện đại dùng đá thật cho các vị trí 'chịu lực' (tam cấp, chân tường, bậc thang) và sơn giả đá cùng tông cho phần 'trang trí' phía trên. Vừa đảm bảo độ bền chỗ cần thiết, vừa tối ưu chi phí và thẩm mỹ tổng thể.",
          "Điều kiện là phải phối màu và cỡ hạt sao cho hai vật liệu 'nói cùng một ngôn ngữ' — đá hạt màu be cạnh cẩm thạch trắng sẽ rối, nhưng đá hạt xám cạnh marble xám vân nhẹ sẽ rất hài hòa.",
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
    intent: "mofu",
    sections: [
      {
        heading: "Cách tính diện tích bề mặt",
        body: [
          "Đo chiều rộng nhân chiều cao từng mảng tường riêng biệt, rồi cộng lại. Trừ đi các cửa kính lớn không sơn — thường trừ từ 50% diện tích cửa trở lên tùy thỏa thuận. Cột tròn tính theo chu vi nhân chiều cao; phào chỉ, gờ trang trí tính theo diện tích triển khai (mặt trước + mặt bên).",
          "Với tường rào: đo chiều dài nhân chiều cao, trừ cổng nếu có. Với mặt tiền có nhiều mảng lõm, lồi: mỗi mặt phẳng tính riêng vì giàn giáo và che chắn mỗi mặt tốn công khác nhau.",
        ],
      },
      {
        heading: "Đơn giá 400.000-600.000 đ/m² gồm những gì",
        body: [
          "Khoảng giá này đã bao gồm vật tư (lót, sơn nền, lớp tạo đá, lớp phủ), nhân công thi công, che chắn và giàn giáo cơ bản. Lớp tạo đá dùng định mức chuẩn khoảng 1,5-2 kg vật liệu cho mỗi m² — đây là lý do báo giá 'rẻ bất thường' thường đồng nghĩa với phun mỏng hoặc bớt lớp. Giá cụ thể trong khoảng trên phụ thuộc loại đá, hiện trạng tường, chiều cao công trình và diện tích.",
          "Giá không bao gồm: xử lý thấm nặng phải làm trước, gia cố kết cấu nếu cần, sơn lại các mảng khác ngoài phạm vi thỏa thuận, và chi phí đi lại cho công trình xa.",
        ],
      },
      {
        heading: "Yếu tố đẩy giá lên hoặc xuống",
        body: [
          "Đẩy giá lên: tường cũ nhiều lỗi phải xử lý nhiều; mặt tiền cao cần giàn giáo phức tạp; nhiều chỉ joint phải dán băng kẻ thẳng; vân cẩm thạch vẽ tay cần thợ tay nghề cao; diện tích nhỏ dưới vài chục m² vì chi phí cố định (che chắn, pha mẫu, di chuyển) không giảm tương ứng.",
          "Đẩy giá xuống: diện tích lớn liền mảng, tường mới phẳng đẹp, ít chỉ joint, loại đá hạt đơn giản. Cùng một loại sơn, hai công trình có thể chênh nhau 30-50% đơn giá chỉ vì hiện trạng nền khác nhau.",
        ],
      },
      {
        heading: "Cột và phào chỉ tính giá riêng",
        body: [
          "Cột tròn, cột vuông thường báo theo mét dài hoặc theo đầu cột tùy đơn vị — vì diện tích triển khai của cột tròn khó đo chính xác theo m². Phào chỉ, đầu cột trang trí tính theo mét dài hoặc theo chi tiết vì khối lượng nhỏ nhưng đòi hỏi tay nghề vẽ vân liền mạch.",
          "Khi nhận báo giá, nên hỏi rõ đơn vị tính (m², mét dài hay đầu cột) để so sánh giữa các nhà thầu cho công bằng.",
        ],
      },
      {
        heading: "Đọc báo giá cho đúng",
        body: [
          "Một báo giá rõ ràng cần ghi: hãng vật tư sử dụng, số lớp hoàn thiện, diện tích từng hạng mục, chi phí giàn giáo và che chắn, thời gian thi công dự kiến, và điều kiện bảo hành. Nếu báo giá chỉ ghi 'sơn giả đá X đ/m²' mà không tách lớp — cần hỏi thêm.",
          "Báo giá quá rẻ (dưới 300.000 đ/m²) thường đã bỏ bớt lớp lót hoặc dùng sơn nội thất cho ngoại thất — nhìn đẹp lúc bàn giao nhưng xuống cấp nhanh. Chênh lệch 100-200k/m² cho chất lượng vật tư và số lớp khác nhau là hợp lý.",
        ],
      },
      {
        heading: "Quy trình báo giá minh bạch",
        body: [
          "Tại songiada.com: khách gửi ảnh và kích thước qua Zalo → được tư vấn sơ bộ → khảo sát tận nơi đo thực tế → phun mẫu duyệt → báo giá chi tiết tách từng hạng mục (vật tư, nhân công, giàn giáo, lịch thi công). Báo giá chính thức chỉ chốt sau khảo sát vì không thể báo giá chính xác qua điện thoại cho công trình thực tế.",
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
    intent: "bofu",
    sections: [
      {
        heading: "Bối cảnh: 5 năm, 150+ công trình, 10.000+ m²",
        body: [
          "Trong 5 năm làm nghề sơn giả đá, songiada.com đã thi công hơn 150 công trình với tổng diện tích bề mặt hơn 10.000 m² — từ biệt thự, nhà phố tại TP.HCM đến quán cafe, showroom ở các tỉnh lân cận. Mỗi công trình là một bài học: có công trình đẹp như mong đợi, có công trình phải làm lại vì sai lầm ở khâu chuẩn bị.",
          "Bài viết này tổng hợp 5 bài học quan trọng nhất mà chúng tôi rút ra — không phải từ sách vở mà từ chính những công trình thực tế đã thi công.",
        ],
      },
      {
        heading: "Bài học 1: Xử lý nền quan trọng hơn vẻ đẹp",
        body: [
          "Trên 150+ công trình đã qua tay, phần lớn vấn đề bong tróc, phồng rộp đến từ nền tường chứ không phải lớp sơn bên ngoài. Chuẩn kỹ thuật của các hãng vật liệu cũng chỉ rõ: nền phải đạt độ ẩm dưới 18%, pH dưới 10 và vữa mới tô đủ 28 ngày. Tường cũ thấm, chân tường ngấm ngược đều là nguồn nước đẩy lớp đá phồng sau mùa mưa.",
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
      {
        heading: "Checklist trước khi ký hợp đồng",
        body: [
          "Từ 5 bài học trên, đây là những điểm khách hàng nên kiểm tra trước khi chọn đơn vị thi công: đơn vị có khảo sát thực tế không hay chỉ báo giá qua điện thoại; có phun mẫu tại công trình không hay chỉ gửi ảnh catalogue; báo giá có tách rõ vật tư, nhân công, giàn giáo không; có hợp đồng bảo hành rõ ràng không; và quan trọng nhất — đơn vị có sẵn công trình tương tự để xem thực tế không.",
          "Một nhà thầu tốt không sợ cho khách xem công trình cũ — họ tự tin vào chất lượng đã làm. Nếu đơn vị chỉ gửi ảnh render hoặc ảnh trên mạng mà không có công trình thực tế để tham quan, nên cân nhắc kỹ.",
        ],
      },
    ],
  },
  {
    slug: "quy-trinh-thi-cong-son-gia-da-tung-lop",
    title: "Quy trình thi công sơn giả đá chuẩn kỹ thuật - Từng lớp một",
    question: "Quy trình thi công chuẩn",
    answer:
      "Hệ sơn giả đá đúng chuẩn gồm 4-5 lớp: xử lý nền và chống thấm, lót kháng kiềm, sơn nền màu, phun lớp tạo đá và phủ bảo vệ. Mỗi lớp có định mức vật liệu và thời gian khô riêng — bớt một lớp hay rút ngắn thời gian khô đều làm giảm tuổi thọ công trình.",
    image: IMG.tho,
    related: "/son-gia-da-mat-tien",
    intent: "mofu",
    sections: [
      {
        heading: "Vì sao phải hiểu quy trình trước khi chọn thầu",
        body: [
          "Sơn giả đá không phải một lớp sơn mà là một hệ nhiều lớp xếp chồng. Lớp nào thiếu hoặc thi công ẩu cũng tạo lỗi chỉ lộ ra sau vài tháng đến vài năm — lúc đó người thi công đã thu tiền xong từ lâu.",
          "Khách hàng không cần biết phun sơn, nhưng nên biết quy trình chuẩn để đối chiếu với báo giá và giám sát tiến độ. Đây là kiến thức giúp bạn phân biệt đơn vị làm đúng và đơn vị bớt công đoạn.",
        ],
      },
      {
        heading: "Bước 0: Kiểm tra và xử lý nền",
        body: [
          "Trước khi mở thùng sơn, nền tường phải đạt ba điều kiện: độ ẩm dưới 18%, pH dưới 10 và vữa mới tô đã khô tối thiểu 28 ngày. Đơn vị chuyên nghiệp sẽ đo ẩm bằng máy tại nhiều vị trí chứ không chỉ nhìn bằng mắt.",
          "Tường cũ cần cạo hết sơn và bột bả mủn, cạo rêu mốc và dầu mỡ, trám vết nứt lớn bằng vữa hoặc vật liệu đàn hồi. Vị trí có dấu hiệu thấm phải tìm và xử lý nguồn nước trước — sơn giả đá che được mặt nhưng không chặn được nước đi từ bên trong ra.",
        ],
      },
      {
        heading: "Lớp 1: Lót kháng kiềm",
        body: [
          "Xi măng và vữa tô có tính kiềm cao. Nếu sơn đá phủ trực tiếp, kiềm sẽ ăn mòn liên kết sơn từ bên dưới — đây là nguyên nhân phổ biến của bong tróc không rõ lý do. Lớp lót kháng kiềm là 'lá chắn' ngăn quá trình đó và tạo bề mặt bám dính đồng nhất.",
          "Lót thường thi công bằng cọ, rulô hoặc súng phun, định mức khoảng 0,1 lít/m² mỗi lượt, cần khô tối thiểu 2 giờ trước lớp kế tiếp. Nhiều hệ ngoại thất dùng hai loại lót: lót trong tăng bám dính và lót màu tạo nền đồng nhất cho lớp đá.",
        ],
      },
      {
        heading: "Lớp 2: Sơn nền màu",
        body: [
          "Lớp nền màu quyết định 'chiều sâu' của lớp đá phía trên. Với granite và đá hạt, nền thường là màu tối hơn màu đá chủ đạo để khe joint và điểm hở hạt không lộ màu vữa. Với cẩm thạch, nền phải láng mịn bằng bả hoặc mastic dẻo chuyên dụng vì vân vẽ sẽ lộ hết nếp bả xấu.",
          "Lớp nền cần khô 4 giờ trở lên trước khi tạo đá. Thi công vội trên nền chưa khô khiến màu loang và độ bám giảm.",
        ],
      },
      {
        heading: "Lớp 3: Tạo đá - lớp kỹ thuật nhất",
        body: [
          "Đá hạt và granite được phun bằng súng chuyên dụng gắn máy nén khí, béc phun thường 4-6mm. Cỡ vân, độ dày hạt phụ thuộc ba yếu tố: đường kính béc, áp lực hơi và khoảng cách súng tới tường — vì vậy cùng một mã màu, hai đội thợ có thể ra hai bề mặt khác nhau nếu kỹ thuật khác nhau.",
          "Định mức chuẩn cho lớp tạo đá khoảng 1,5-2 kg/m², tạo màng khô 0,4-0,7mm mỗi lớp. Phun quá mỏng để tiết kiệm vật liệu là lý do nhiều công trình nhìn 'lỏng' hạt, thiếu chiều sâu và nhanh xuống màu. Vân cẩm thạch thì vẽ tay trên nền bả — yêu cầu thợ có tay nghề phác vân liền mạch qua mạch joint.",
          "Kẻ joint (đường ron giả đá khối) được dán băng keo trước khi phun và gỡ ra ngay sau khi phun xong từng mảng. Joint thẳng, kích thước ô hợp lý với nhịp kiến trúc là 50% thẩm mỹ của công trình hoa cương.",
        ],
      },
      {
        heading: "Lớp 4: Phủ bảo vệ",
        body: [
          "Lớp phủ trong suốt gốc acrylic-silicone là 'áo giáp' chống UV, chống thấm bề mặt và giúp rửa bụi dễ dàng. Thiếu lớp này, mặt hướng Tây có thể cháy màu chỉ sau 1-2 năm nắng gắt.",
          "Lớp phủ thi công khi lớp đá đã khô tối thiểu 4 giờ, định mức khoảng 0,1 lít/m². Độ bóng nên chọn vừa phải cho mặt tiền ngoài trời — bóng quá cao gây chói và lộ vết bẩn, quá mờ thì bụi dễ bám lại.",
        ],
      },
      {
        heading: "Thời gian và điều kiện thời tiết",
        body: [
          "Tổng chu kỳ chuẩn cho một mặt tường gồm: chờ khô giữa các lớp (lót 2 giờ, nền 4 giờ, đá 4-6 giờ, phủ 3-4 giờ mỗi lượt) cộng thời gian thi công thực tế. Một hạng mục 30-50m² thường cần 3-5 ngày nắng tốt; mùa mưa kéo dài hơn vì phải chờ thời tiết.",
          "Không thi công khi độ ẩm không khí trên 85%, khi dự báo mưa trong ngày hoặc nắng gắt buổi trưa làm sơn khô bề mặt quá nhanh gây nứt chân chim. Bề mặt hoàn thiện cần tránh nước hoàn toàn trong 8 giờ đầu và đạt cứng thực sau vài ngày — đây là lý do đội thi công có trách nhiệm luôn theo dõi dự báo thời tiết trước khi xếp lịch.",
        ],
      },
      {
        heading: "Cách nhận biết thi công bớt lớp",
        body: [
          "Ba dấu hiệu dễ nhận thấy: báo giá không tách từng lớp vật tư mà chỉ ghi một dòng 'sơn giả đá trọn gói'; tiến độ hứa nhanh bất thường (xong vài chục m² trong 1-2 ngày kể cả xử lý nền); và thợ không mang theo máy đo ẩm hay thiết bị phun chuyên dụng.",
          "Báo giá của songiada.com luôn tách rõ từng lớp vật tư, định mức và thời gian chờ khô — khách hàng có thể đối chiếu trực tiếp khi giám sát. Đây cũng là căn cứ cho bảo hành 3 năm sau nghiệm thu.",
        ],
      },
    ],
  },
  {
    slug: "tuong-cu-tuong-am-co-son-gia-da-duoc-khong",
    title: "Tường cũ, tường ẩm có thi công sơn giả đá được không?",
    question: "Tường cũ và tường ẩm",
    answer:
      "Được trong đa số trường hợp, miễn là nền được đánh giá và xử lý đúng. Tường cũ cần cạo phần mủn về vữa chắc, tường ẩm cần xử lý nguồn nước và đạt độ ẩm dưới 18% trước khi lót. Bỏ qua các bước này là nguyên nhân chính của bong phồng sau mùa mưa.",
    image: IMG.cong,
    related: "/son-gia-da-hat",
    intent: "mofu",
    sections: [
      {
        heading: "Câu trả lời nhanh",
        body: [
          "Khoảng một nửa công trình songiada.com nhận là tường cũ hoặc tường có vấn đề về ẩm, và phần lớn đều làm được. Câu hỏi đúng không phải 'có làm được không' mà là 'nền cần xử lý gì và tốn thêm bao nhiêu' trước khi lớp đá được phun lên.",
          "Tường mới và tường cũ có chi phí xử lý nền rất khác nhau — đây là lý do không thể báo giá qua điện thoại mà không khảo sát.",
        ],
      },
      {
        heading: "Đánh giá hiện trạng nền thế nào",
        body: [
          "Ba kiểm tra cơ bản: đo độ ẩm bằng máy ở nhiều vị trí (chuẩn cho phép dưới 18%), đo pH bề mặt (dưới 10 là đạt) và kiểm tra độ bám của lớp hoàn thiện cũ bằng cách cào thử hoặc dán kéo băng.",
          "Tường sơn cũ còn bám chắc, không phấn hóa thì chỉ cần chà nhám, vệ sinh rồi lót trực tiếp. Tường có bột bả mủn, sơn bong từng mảng hoặc phấn trắng khi quệt tay thì buộc cạo về lớp vữa — sơn lên lớp mủn giống như dán băng keo lên bụi.",
        ],
      },
      {
        heading: "Tường ẩm - tìm nguồn trước khi xử lý",
        body: [
          "Ẩm tường luôn có nguồn: nước mưa thấm qua khe cửa hoặc nứt ngoài nhà; nước ngầm ngấm ngược ở chân tường, tường rào; hoặc nước từ mái, máng xối đổ xuống. Mỗi nguồn một cách xử lý — trám nứt, chống thấm chân tường, sửa máng, hoặc tạo khe thoát.",
          "Xử lý xong nguồn nước, tường cần thời gian khô lại trước khi đo ẩm lần hai. Với nền mới tô, tối thiểu 28 ngày là chuẩn chung của các hãng vật liệu lớn. Lót kháng kiềm lên nền còn ẩm là 'niêm phong' hơi nước bên trong — lớp đá sẽ phồng đúng vào mùa mưa sau.",
        ],
      },
      {
        heading: "Các trường hợp nền khó và cách xử lý",
        body: [
          "Tường rào và chân tường sát đất: nước ngầm theo mao quản đi lên không có điểm dừng. Cần lớp chống thấm chân tường riêng và nên kết thúc lớp đá cách mặt đất một khoảng, không nên phun sát đất.",
          "Tường chung với nhà hàng xóm bị thấm từ phía họ: nước đến từ bên kia tường thì xử lý phía mình chỉ giảm chứ không triệt. Trường hợp này nên tư vấn kỹ kỳ vọng trước khi làm.",
          "Tường thạch cao, tấm xi măng, ván: sơn giả đá bám được nhưng cần lót chuyên dụng cho nền không phải xi măng và kiểm tra độ rung của tấm — tấm chuyển vị nhiều sẽ làm joint nứt theo mạch ghép.",
        ],
      },
      {
        heading: "Chi phí xử lý nền tính thế nào",
        body: [
          "Xử lý nền là hạng mục riêng, tách khỏi đơn giá sơn giả đá 400.000-600.000 đ/m². Cạo sơn cũ, trám nứt, chống thấm cục bộ hay bả lại toàn bộ đều có đơn giá khác nhau — báo giá đúng phải liệt kê từng hạng mục kèm diện tích dự kiến.",
          "Cảnh giác với báo giá 'trọn gói' thấp bất thường cho tường cũ: hoặc họ chưa nhìn kỹ nền, hoặc định không xử lý. Cả hai trường hợp đều dẫn tới phát sinh giữa chừng hoặc lỗi sau bàn giao.",
        ],
      },
      {
        heading: "Khi nào nên hoãn hoặc không nên làm",
        body: [
          "Tường đang thấm ròng ròng, nguồn nước chưa chặn được — làm ngay là bỏ tiền. Tường kết cấu yếu, vữa bóp rỗ khi ấn tay — cần gia cố trước. Tường sắp bị che kín bởi hạng mục khác (mái che, lam trang trí) — nên hoàn thiện hạng mục đó trước.",
          "songiada.com khảo sát và đo ẩm miễn phí trước khi báo giá. Nếu nền chưa đạt, chúng tôi sẽ nói rõ cần xử lý gì, tốn bao lâu — thà mất một công trình vì nói thật còn hơn nhận một công trình chắc chắn hỏng.",
        ],
      },
    ],
  },
  {
    slug: "dau-hieu-nha-thau-son-gia-da-kem",
    title: "7 dấu hiệu nhận biết đơn vị thi công sơn giả đá kém chuyên nghiệp",
    question: "Chọn đúng nhà thầu",
    answer:
      "Bảy dấu hiệu cần cảnh giác: không khảo sát thực tế, không đo ẩm nền, không phun mẫu duyệt trước, báo giá một dòng trọn gói, không nêu được hệ vật liệu và định mức, hứa bảo hành mơ hồ, và không có công trình thật cho khách xem.",
    image: IMG.soSanh,
    related: "/son-gia-da-biet-thu",
    intent: "bofu",
    sections: [
      {
        heading: "Vì sao cần checklist trước khi ký hợp đồng",
        body: [
          "Sơn giả đá là vật liệu 'chậm nói thật': lỗi thi công hiếm khi lộ ngay mà thường xuất hiện sau một mùa mưa. Khi đó tranh chấp rất khó vì hầu hết hợp đồng dân dụng không ghi rõ quy trình và điều kiện bảo hành.",
          "Bảy dấu hiệu dưới đây được rút ra từ thực tế tiếp nhận và sửa chữa nhiều công trình do đơn vị khác làm hỏng. Đơn vị nào vi phạm một- hai dấu hiệu cần hỏi thêm; vi phạm từ ba trở lên nên tìm đơn vị khác.",
        ],
      },
      {
        heading: "1. Báo giá qua điện thoại, không khảo sát",
        body: [
          "Không ai biết nền tường của bạn thế nào nếu chưa đến tận nơi: ẩm hay khô, phẳng hay lồi lõm, bả mủn hay còn chắc. Báo giá chỉ qua ảnh gửi Zalo nghĩa là họ đang báo giá cho 'tường lý tưởng' — và sẽ phát sinh khi thấy tường thật.",
          "Đơn vị nghiêm túc luôn đến khảo sát: đo diện tích, đo ẩm nền, xem hướng nắng và lịch sử thấm trước khi lên báo giá.",
        ],
      },
      {
        heading: "2. Không phun mẫu duyệt trước khi làm đại trà",
        body: [
          "Màu trên catalogue và màu trên tường vài chục m² khác nhau rất xa — hạt, vân, độ bóng đều thay đổi theo ánh sáng thật. Đơn vị chỉ gửi ảnh mẫu rồi hẹn ngày làm là đang đẩy rủi ro về phía bạn.",
          "Quy trình đúng: phun tấm mẫu hoặc một ô thử trên tường thật, khách xem dưới nắng ở nhiều thời điểm trong ngày, duyệt xong mới thi công. Mẫu đã duyệt là chuẩn nghiệm thu.",
        ],
      },
      {
        heading: "3. Báo giá một dòng 'trọn gói'",
        body: [
          "Báo giá đúng phải tách riêng: xử lý nền, lót kháng kiềm, sơn nền, lớp tạo đá, lớp phủ, giàn giáo. Một dòng duy nhất 'thi công sơn giả đá trọn gói X đ/m²' không cho bạn cách nào kiểm tra họ định dùng vật tư gì, bao nhiêu lớp.",
          "Khi hai đơn vị chênh nhau 30-50% đơn giá, điểm khác thường nằm ở số lớp và định mức vật liệu chứ không phải tay nghề. Hỏi thẳng: lớp tạo đá định mức bao nhiêu kg/m²? Câu trả lời đúng quanh 1,5-2 kg/m²; đơn vị không trả lời được con số này là dấu hiệu xấu.",
        ],
      },
      {
        heading: "4. Không nêu được hệ vật liệu cụ thể",
        body: [
          "'Sơn giả đá loại tốt' không phải một hệ vật liệu. Hỏi tên hãng, mã sản phẩm từng lớp, và đối chiếu với tài liệu kỹ thuật của hãng — hãng lớn nào cũng công bố quy trình hệ thống từ lót đến phủ.",
          "Đơn vị trộn nhiều hãng tùy tiện hoặc dùng 'sơn xịn nhưng lót rẻ' là cách tiết kiệm ngầm phổ biến: lớp lót kém là điểm đầu tiên mất bám khi nền kiềm tính ăn ngược lên.",
        ],
      },
      {
        heading: "5. Hứa bảo hành mơ hồ hoặc quá dài",
        body: [
          "'Bảo hành 10 năm' nghe hay nhưng thường không có điều khoản — hỏi thì họ nói 'bảo hành mọi lỗi'. Bảo hành nghiêm túc phải ghi rõ: bao lâu, lỗi nào được bảo hành (bong phồng do thi công), lỗi nào loại trừ (nứt kết cấu, nguồn nước mới, va đập).",
          "Bảo hành 3 năm có điều khoản rõ ràng đáng tin hơn bảo hành 10 năm miệng. Kiểm tra thêm: đơn vị có địa chỉ, có số điện thoại cố định để liên hệ sau này không.",
        ],
      },
      {
        heading: "6. Sẵn sàng thi công bất chấp thời tiết",
        body: [
          "Sơn nước không thể làm tốt khi độ ẩm không khí trên 85%, trước đợt mưa hoặc trên nền chưa khô. Đơn vị hứa 'làm cả mùa mưa, mưa cũng làm' đang đánh đổi chất lượng lấy tiến độ — lớp đá phun lên nền ẩm sẽ phồng.",
          "Đơn vị chuyên nghiệp sẵn sàng hoãn ngày khi thời tiết xấu và ghi điều này trong lịch thi công. Trễ vài ngày vì mưa rẻ hơn nhiều so với làm lại cả mảng tường.",
        ],
      },
      {
        heading: "7. Không có công trình thật để xem",
        body: [
          "Ảnh render, ảnh lấy trên mạng hay video không rõ nguồn không chứng minh được tay nghề. Đơn vị có 5-10 năm kinh nghiệm luôn có vài công trình đã bàn giao cho bạn đến xem trực tiếp — nhìn joint có thẳng không, màu có đều không, góc cạnh có sạch không.",
          "songiada.com có 150+ công trình đã bàn giao tại TP.HCM và lân cận, luôn sẵn sàng dẫn khách xem công trình cùng loại hình trước khi ký hợp đồng. Đây là cách kiểm chứng trực tiếp nhất cho mọi lời cam kết trên giấy.",
        ],
      },
      {
        heading: "Checklist hỏi trước khi ký",
        body: [
          "Tóm tắt nhanh năm câu hỏi gửi qua Zalo trước khi hẹn khảo sát: có khảo sát và đo ẩm tại công trình không; có phun mẫu duyệt trước không; báo giá có tách từng lớp vật tư không; hệ vật liệu dùng là hãng nào, định mức lớp đá bao nhiêu kg/m²; bảo hành bao lâu và lỗi nào được bảo hành.",
          "Đơn vị trả lời rõ ràng, nhanh và có văn bản cho từng câu là đơn vị đáng cho khảo sát. Đơn vị lảng tránh hoặc chỉ nhấn mạnh 'giá rẻ nhất' nên loại ngay từ vòng này.",
        ],
      },
    ],
  },
];
