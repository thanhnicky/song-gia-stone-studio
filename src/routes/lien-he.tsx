import { createFileRoute } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/site/blocks";
import { QuoteForm } from "@/components/site/QuoteForm";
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
        "Gửi yêu cầu báo giá sơn giả đá hoặc gọi, nhắn Zalo 0939 99 66 87. Nhận công trình tại TP.HCM và tỉnh lân cận.",
      jsonLd: [localBusinessLd(), breadcrumbLd(CRUMBS)],
    }),
  component: Contact,
});

function Contact() {
  return (
    <div className="container-site pt-8 pb-20">
      <Breadcrumbs crumbs={CRUMBS} />
      <div className="mt-12 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1>Liên hệ báo giá</h1>
          <p className="mt-5 text-lg">
            Gọi hoặc nhắn Zalo {SITE.phoneDisplay}. Gửi kèm ảnh mảng tường và kích thước, chúng tôi
            ước tính được ngay trước khi hẹn khảo sát.
          </p>
          <a
            href={SITE.phoneHref}
            className="mt-8 block font-sans font-semibold text-4xl text-bronze-deep"
          >
            {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.zaloHref}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block underline underline-offset-4"
          >
            Nhắn Zalo
          </a>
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
        <div id="bao-gia-form" className="lg:col-span-6 lg:col-start-7">
          <h2 className="mb-8 text-3xl">Gửi yêu cầu</h2>
          <QuoteForm full />
        </div>
      </div>
      <iframe
        title="Bản đồ TP. Hồ Chí Minh"
        src={SITE.mapSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="mt-16 h-96 w-full rounded-[2px] border"
      />
    </div>
  );
}
