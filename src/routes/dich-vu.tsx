import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero, QuoteButtons } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { IMG } from "@/lib/images";
import { breadcrumbLd, localBusinessLd, pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

const CRUMBS = [{ name: "Dịch vụ", path: "/dich-vu" }];

export const Route = createFileRoute("/dich-vu")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/dich-vu",
      title: "Sơn hiệu ứng, sơn giả bê tông, hoàn thiện cao cấp | songiada.com",
      description:
        "Sơn giả đá, sơn giả bê tông, sơn hiệu ứng vôi mịn và sơn hệ nước cho nội ngoại thất tại TP.HCM. Duyệt mẫu trước khi làm.",
      jsonLd: [localBusinessLd(), breadcrumbLd(CRUMBS)],
    }),
  component: Services,
});

const ITEMS = [
  {
    name: "Sơn giả đá",
    text: "Đá hạt, cẩm thạch, granite, terrazzo cho mặt tiền, cột, cổng, sảnh. Đây là nghề chính của chúng tôi.",
    img: IMG.bietThu,
    to: "/thi-cong-son-gia-da" as const,
  },
  {
    name: "Sơn giả bê tông",
    text: "Vết bay, lỗ ty, sắc xám lạnh hay ấm trên tường thạch cao, tường xây. Hợp loft, văn phòng, quán.",
    img: IMG.beTong,
    to: null,
  },
  {
    name: "Sơn hiệu ứng nghệ thuật",
    text: "Vôi mịn, stucco, mây loang tông đất. Mỗi mảng được kéo tay nên không mảng nào trùng mảng nào.",
    img: IMG.hieuUng,
    to: null,
  },
  {
    name: "Sơn hệ nước hoàn thiện",
    text: "Bả, lót, phủ gốc nước ít mùi cho nhà đang ở, phòng ngủ trẻ nhỏ và không gian kín.",
    img: IMG.tho,
    to: null,
  },
];

function Services() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Dịch vụ"
        title="Sơn hiệu ứng và hoàn thiện bề mặt"
        answer="Ngoài sơn giả đá, songiada.com làm sơn giả bê tông, sơn hiệu ứng vôi mịn và sơn hệ nước hoàn thiện cho nội ngoại thất. Công trình nào cũng phun mẫu trước, chốt mẫu rồi mới làm đại trà."
      >
        <QuoteButtons />
      </PageHero>

      <div className="container-site section-space space-y-20 lg:space-y-28">
        {ITEMS.map((item, i) => (
          <section key={item.name} className="reveal grid gap-8 lg:grid-cols-12 lg:items-center">
            <div
              className={cn(
                "overflow-hidden rounded-xl lg:col-span-7",
                i % 2 === 1 && "lg:order-2 lg:col-span-6 lg:col-start-7",
              )}
            >
              <img
                src={item.img.src}
                alt={item.img.alt}
                loading="lazy"
                className={cn("w-full object-cover", i % 2 === 1 ? "aspect-4/3" : "aspect-3/2")}
              />
            </div>
            <div className={cn("lg:col-span-4 lg:col-start-9", i % 2 === 1 && "lg:col-start-2")}>
              <h2>{item.name}</h2>
              <p className="mt-4 text-muted-foreground">{item.text}</p>
              {item.to ? (
                <Link to={item.to} className="mt-5 inline-block underline underline-offset-4">
                  Xem chi tiết
                </Link>
              ) : (
                <Link to="/lien-he" className="mt-5 inline-block underline underline-offset-4">
                  Gửi ảnh để tư vấn
                </Link>
              )}
            </div>
          </section>
        ))}
      </div>

      <CtaBand />
    </>
  );
}
