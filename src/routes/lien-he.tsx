import { createFileRoute } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/site/blocks";
import { breadcrumbLd, localBusinessLd, pageHead } from "@/lib/seo";
import { SITE } from "@/lib/site";

const CRUMBS = [{ name: "Liên hệ", path: "/lien-he" }];

export const Route = createFileRoute("/lien-he")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/lien-he",
      title: "Liên hệ báo giá sơn giả đá, hotline 0939 99 66 87 | songiada.com",
      description:
        "Gọi hoặc nhắn Zalo 0939 99 66 87 để nhận báo giá sơn giả đá. Gửi kèm ảnh mảng tường và kích thước, chúng tôi ước tính ngay trước khi hẹn khảo sát.",
      jsonLd: [localBusinessLd(), breadcrumbLd(CRUMBS)],
    }),
  component: Contact,
});

function Contact() {
  return (
    <div className="container-site pt-8 pb-20">
      <Breadcrumbs crumbs={CRUMBS} />
      <div className="mt-12 max-w-3xl">
        <h1>Liên hệ báo giá qua Zalo</h1>
        <p className="mt-5 text-lg">
          Gọi hoặc nhắn Zalo {SITE.phoneDisplay}. Gửi kèm ảnh mảng tường và kích thước, chúng tôi
          ước tính được ngay trước khi hẹn khảo sát.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={SITE.zaloHref}
            target="_blank"
            rel="noreferrer"
            data-cta="contact_page_zalo"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-bronze-deep px-6 py-3 font-semibold"
          >
            Nhắn Zalo ngay
          </a>
          <a
            href={SITE.phoneHref}
            data-cta="contact_page_call"
            className="inline-flex items-center gap-2 border border-ink-foreground/30 hover:bg-secondary px-6 py-3 font-semibold"
          >
            Gọi {SITE.phoneDisplay}
          </a>
        </div>
        <address className="mt-10 not-italic">
          <dl>
            {[
              ["Đơn vị", SITE.businessName],
              ...(SITE.address ? [["Địa chỉ", SITE.address]] : []),
              ...(SITE.email ? [["Email", SITE.email]] : []),
              ["Giờ làm việc", SITE.hoursNote],
              ["Khu vực", SITE.area],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-t py-3">
                <dt className="text-muted-foreground">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </address>
      </div>
      <iframe
        title="Bản đồ TP. Hồ Chí Minh"
        src={SITE.mapSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="mt-16 h-96 w-full rounded-none border"
      />
    </div>
  );
}
