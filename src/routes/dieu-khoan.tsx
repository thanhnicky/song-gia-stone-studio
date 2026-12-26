import { createFileRoute } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/site/blocks";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { SITE } from "@/lib/site";

const CRUMBS = [{ name: "Điều khoản", path: "/dieu-khoan" }];

export const Route = createFileRoute("/dieu-khoan")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/dieu-khoan",
      title: "Điều khoản sử dụng | songiada.com",
      description: "Điều khoản sử dụng nội dung, đơn giá tham khảo và hình ảnh trên songiada.com.",
      jsonLd: [breadcrumbLd(CRUMBS)],
    }),
  component: Terms,
});

function Terms() {
  return (
    <article className="container-site pt-8 pb-24">
      <Breadcrumbs crumbs={CRUMBS} />
      <div className="mt-12 max-w-2xl space-y-5">
        <h1>Điều khoản sử dụng</h1>
        <p className="text-sm text-muted-foreground">Cập nhật {SITE.updatedLabel}</p>
        <h2 className="pt-4 text-2xl">Đơn giá và ước tính</h2>
        <p>
          Đơn giá và kết quả công cụ tính trên trang chỉ để dự trù. Giá thi công chính thức là giá
          trong báo giá và hợp đồng sau khảo sát.
        </p>
        <h2 className="pt-4 text-2xl">Hình ảnh</h2>
        <p>
          Hình ảnh trên website là công trình thực tế đã thi công. Màu và vân thực tế xác nhận theo mẫu duyệt tại công trình.
        </p>
        <h2 className="pt-4 text-2xl">Bảo hành</h2>
        <p>
          Thời hạn và phạm vi bảo hành áp dụng theo hợp đồng của từng công trình, tiêu chuẩn 3 năm
          cho lỗi do thi công.
        </p>
      </div>
    </article>
  );
}
