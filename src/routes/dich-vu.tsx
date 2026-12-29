import { createFileRoute, Link } from "@tanstack/react-router";

import { Frame, PageHero, QuoteButtons } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { SERVICE_ITEMS } from "@/lib/content/services";
import { breadcrumbLd, localBusinessLd, pageHead, serviceLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

const CRUMBS = [{ name: "Dịch vụ", path: "/dich-vu" }];

export const Route = createFileRoute("/dich-vu")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/dich-vu",
      title: "6 dịch vụ thi công sơn giả đá chuyên nghiệp tại TP.HCM | songiada.com",
      description:
        "Nhà thầu thi công sơn giả đá hoa cương, đá hạt, cẩm thạch, mặt tiền, cột và biệt thự. 5 năm kinh nghiệm, 150+ công trình đã bàn giao. Khảo sát miễn phí, duyệt mẫu thật tại công trình, bảo hành 3 năm bằng hợp đồng.",
      jsonLd: [
        localBusinessLd(),
        ...SERVICE_ITEMS.map((s) => serviceLd(s.title, s.line, s.to)),
        breadcrumbLd(CRUMBS),
      ],
    }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Dịch vụ sơn giả đá"
        title="Sơn giả đá theo chuẩn nghề – đẹp, bền, đúng mẫu"
        answer="songiada.com là nhà thầu thi công sơn giả đá chuyên nghiệp tại TP.HCM và tỉnh lân cận với 5 năm kinh nghiệm, 150+ công trình đã bàn giao. Chọn mẫu hoa cương, đá hạt hay cẩm thạch, rồi chốt cách thi công cho mặt tiền, cột và biệt thự. Công trình nào cũng duyệt mẫu thật tại công trình trước khi làm đại trà - cam kết đúng mẫu đã duyệt."
      >
        <QuoteButtons />
      </PageHero>
      <div className="container-site section-space space-y-20 lg:space-y-28">
        {SERVICE_ITEMS.map((item, i) => (
          <section key={item.to} className="reveal grid gap-8 lg:grid-cols-12 lg:items-center">
            <Link
              to={item.to}
              aria-label={`Xem ${item.title}`}
              className={cn(
                "group lg:col-span-7",
                i % 2 === 1 && "lg:order-2 lg:col-span-6 lg:col-start-7",
              )}
            >
              <Frame img={item.img} className={i % 2 === 1 ? "aspect-3/2" : "aspect-3/2"} />
            </Link>
            <div className={cn("lg:col-span-4 lg:col-start-9", i % 2 === 1 && "lg:col-start-2")}>
              <h2>{item.title}</h2>
              <p className="mt-4 text-muted-foreground">{item.line}</p>
              <Link to={item.to} className="mt-5 inline-block underline underline-offset-4">
                Xem chi tiết
              </Link>
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
