import { createFileRoute } from "@tanstack/react-router";

import { PageHero, QuoteButtons } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { IMG } from "@/lib/images";
import { breadcrumbLd, localBusinessLd, pageHead } from "@/lib/seo";

const CRUMBS = [{ name: "Quy trình thi công", path: "/quy-trinh-thi-cong" }];

export const Route = createFileRoute("/quy-trinh-thi-cong")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/quy-trinh-thi-cong",
      title: "Quy trình thi công sơn giả đá 5 bước | songiada.com",
      description:
        "Khảo sát, duyệt mẫu, báo giá, thi công, nghiệm thu và bảo hành 3 năm. Xem việc của từng bước và phần chủ nhà cần chuẩn bị.",
      jsonLd: [localBusinessLd(), breadcrumbLd(CRUMBS)],
    }),
  component: ProcessPage,
});

const STAGES = [
  {
    name: "Khảo sát",
    work: "Đo từng mảng, đo ẩm, soi vết nứt, ghi hướng nắng và lối dựng giáo.",
    owner: "Gửi trước vài ảnh toàn cảnh và cận tường qua Zalo.",
  },
  {
    name: "Tư vấn và duyệt mẫu",
    work: "Đề xuất loại đá, màu, cỡ hạt, cách chia joint. Phun tấm mẫu hoặc ô thử trên tường.",
    owner: "Xem mẫu ngoài trời, nhìn từ cổng, rồi xác nhận một mẫu.",
  },
  {
    name: "Báo giá",
    work: "Tách vật tư từng lớp, nhân công, giàn giáo, phần xử lý nền, thời gian và bảo hành.",
    owner: "Hỏi kỹ phạm vi, chốt lịch và đợt thanh toán trong hợp đồng.",
  },
  {
    name: "Thi công",
    work: "Che chắn, cạo vá, chống thấm, lót, sơn nền, dán joint, tạo đá, phủ. Gửi ảnh tiến độ mỗi mốc.",
    owner: "Chuẩn bị nguồn điện nước, nơi để vật tư, báo hàng xóm nếu mảng sát ranh.",
  },
  {
    name: "Nghiệm thu và bảo hành",
    work: "Đối chiếu mẫu dưới nắng, dặm lỗi, tháo giáo, vệ sinh, giao phiếu bảo hành 3 năm.",
    owner: "Giữ lại hộp vật liệu dặm cùng lô và hướng dẫn chăm sóc.",
  },
];

function ProcessPage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Quy trình"
        title="Quy trình thi công sơn giả đá"
        answer="Quy trình gồm khảo sát, tư vấn và duyệt mẫu, báo giá, thi công, nghiệm thu kèm bảo hành 3 năm. Mẫu được duyệt trước khi làm đại trà, ảnh tiến độ gửi qua Zalo nên chủ nhà ở xa vẫn theo dõi được."
        img={IMG.tho}
      >
        <QuoteButtons />
      </PageHero>

      <ol className="container-site section-space">
        {STAGES.map((s) => (
          <li key={s.name} className="grid gap-4 border-t py-10 lg:grid-cols-12 lg:gap-8">
            <h2 className="text-3xl lg:col-span-4">{s.name}</h2>
            <p className="lg:col-span-5">{s.work}</p>
            <div className="text-muted-foreground lg:col-span-3">
              <p className="eyebrow">Phần chủ nhà</p>
              <p className="mt-2 text-base">{s.owner}</p>
            </div>
          </li>
        ))}
      </ol>

      <CtaBand />
    </>
  );
}
