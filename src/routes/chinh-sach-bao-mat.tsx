import { createFileRoute } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/site/blocks";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { SITE } from "@/lib/site";

const CRUMBS = [{ name: "Chính sách bảo mật", path: "/chinh-sach-bao-mat" }];

export const Route = createFileRoute("/chinh-sach-bao-mat")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/chinh-sach-bao-mat",
      title: "Chính sách bảo mật | songiada.com",
      description: "Cách songiada.com thu thập và sử dụng thông tin bạn gửi qua biểu mẫu báo giá.",
      jsonLd: [breadcrumbLd(CRUMBS)],
    }),
  component: Privacy,
});

function Privacy() {
  return (
    <article className="container-site pt-8 pb-24">
      <Breadcrumbs crumbs={CRUMBS} />
      <div className="mt-12 max-w-2xl space-y-5">
        <h1>Chính sách bảo mật</h1>
        <p className="text-sm text-muted-foreground">Cập nhật {SITE.updatedLabel}</p>
        <h2 className="pt-4 text-2xl">Thông tin được thu thập</h2>
        <p>
          Họ tên, số điện thoại, loại công trình, diện tích và nội dung bạn tự điền vào biểu mẫu báo
          giá, cùng trang bạn gửi từ đó.
        </p>
        <h2 className="pt-4 text-2xl">Mục đích sử dụng</h2>
        <p>
          Chỉ dùng để liên hệ, khảo sát, báo giá và chăm sóc bảo hành. Chúng tôi không bán hay cho
          thuê thông tin của bạn.
        </p>
        <h2 className="pt-4 text-2xl">Quyền của bạn</h2>
        <p>
          Muốn xem, sửa hoặc xóa thông tin đã gửi, gọi {SITE.phoneDisplay}. Trang có nhúng bản đồ
          Google và phông chữ Google, các dịch vụ này có thể ghi nhận địa chỉ IP của bạn.
        </p>
      </div>
    </article>
  );
}
