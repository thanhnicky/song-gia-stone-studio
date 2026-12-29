import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleDollarSign, HardHat, ShieldCheck, Sun } from "lucide-react";

import {
  ArrowLink,
  FaqList,
  Frame,
  ProcessTimeline,
  SectionHeading,
} from "@/components/site/blocks";
import { StoneEvidence } from "@/components/site/StoneEvidence";
import { CtaBand } from "@/components/site/CtaBand";
import { Button } from "@/components/ui/button";
import { HOME_FAQS } from "@/lib/content/faqs";
import { PROJECTS } from "@/lib/content/projects";
import { SERVICE_ITEMS, STONE_SAMPLES } from "@/lib/content/services";
import { IMG } from "@/lib/images";
import { faqLd, localBusinessLd, pageHead, serviceLd } from "@/lib/seo";
import { SITE, STATS } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => {
    const head = pageHead({
      path: "/",
      title: "Nhà thầu thi công sơn giả đá TP.HCM | Đơn vị thi công sơn đá chuyên nghiệp",
      image: IMG.hero.src,
      description:
        "Nhà thầu thi công sơn giả đá chuyên nghiệp tại TP.HCM với 5 năm kinh nghiệm, 150+ công trình đã bàn giao. Thi công sơn giả đá cho biệt thự, nhà phố với giá 400.000 đến 600.000 đ/m². Duyệt mẫu thật tại công trình, bảo hành 3 năm bằng hợp đồng.",
      jsonLd: [
        localBusinessLd(),
        ...SERVICE_ITEMS.map((s) => serviceLd(s.title, s.line, s.to)),
        faqLd(HOME_FAQS),
      ],
    });
    return {
      ...head,
      links: [
        ...head.links,
        {
          rel: "preload",
          as: "image",
          href: IMG.heroMobile.src,
          media: "(max-width: 767px)",
          fetchPriority: "high" as const,
        },
        {
          rel: "preload",
          as: "image",
          href: IMG.hero.src,
          media: "(min-width: 768px)",
          fetchPriority: "high" as const,
        },
      ],
    };
  },
  component: Home,
});

const SERVICE_LAYOUTS = [
  { className: "lg:col-span-7", ratio: "aspect-3/2 lg:aspect-4/5" },
  { className: "lg:col-span-4 lg:col-start-9 lg:mt-32", ratio: "aspect-3/2 lg:aspect-4/5" },
  { className: "lg:col-span-5 lg:col-start-2", ratio: "aspect-3/2" },
  { className: "lg:col-span-5 lg:col-start-8 lg:mt-20", ratio: "aspect-3/2 lg:aspect-3/2" },
  { className: "lg:col-span-4 lg:mt-12", ratio: "aspect-3/2 lg:aspect-4/5" },
  { className: "lg:col-span-7 lg:col-start-6", ratio: "aspect-3/2" },
];
const SERVICES = SERVICE_ITEMS.map((s, i) => ({ ...s, ...SERVICE_LAYOUTS[i] }));

const REASONS = [
  {
    icon: CircleDollarSign,
    name: "Tiết kiệm 60-70% so với ốp đá thật",
    text: "Giá 400.000 đến 600.000 đ/m². Không gia cố kết cấu, rút ngắn thời gian thi công.",
  },
  {
    icon: Sun,
    name: "Chịu nắng mưa, không lo phai màu",
    text: "Hệ lót kháng kiềm + phủ chống UV chuyên dụng. 150+ công trình đã kiểm chứng độ bền.",
  },
  {
    icon: HardHat,
    name: "Đội thợ chuyên sâu",
    text: "Thợ phun và thợ vẽ vân làm riêng biệt. Duyệt mẫu thật tại công trình - cam kết đúng mẫu đã duyệt.",
  },
  {
    icon: ShieldCheck,
    name: "Bảo hành 3 năm - Hợp đồng rõ ràng",
    text: "Bảo hành bằng văn bản cho mọi lỗi bong tróc, phồng rộp do thi công. Hỗ trợ trọn đời.",
  },
];

const MOSAIC = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-24",
  "lg:col-span-4",
  "lg:col-span-4 lg:mt-16",
  "lg:col-span-4",
  "lg:col-span-10 lg:col-start-2",
];

function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[82svh] items-end overflow-hidden bg-ink text-ink-foreground lg:min-h-[86svh]">
        <picture>
          <source media="(max-width: 767px)" srcSet={IMG.heroMobile.src} />
          <img
            src={IMG.hero.src}
            alt={IMG.hero.alt}
            width={IMG.hero.w}
            height={IMG.hero.h}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/45 to-ink/15" />
        <div className="container-site grid gap-10 pt-28 pb-24 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pb-20">
          <div className="max-w-3xl">
            <p className="eyebrow text-ink-foreground/85">Nhà thầu thi công sơn giả đá TP.HCM</p>
            <h1 className="mt-5 max-w-[760px]">Nhà thầu thi công sơn giả đá TP.HCM - Đơn vị thi công sơn đá chuyên nghiệp</h1>
            <p className="mt-6 max-w-xl text-lg text-ink-foreground/85">
              Duyệt mẫu thật tại công trình trước khi thi công. Giá 400.000 đến 600.000 đ/m², bảo hành 3 năm bằng hợp đồng. Đã bàn giao 150+ công trình tại TP.HCM.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-bronze-deep"
              >
                <a href={SITE.zaloHref} target="_blank" rel="noreferrer">
                  Nhận báo giá qua Zalo
                </a>
              </Button>
              <Button asChild size="lg" variant="line-light">
                <Link to="/cong-trinh">Xem 150+ công trình đã làm</Link>
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <p className="text-xs tracking-[0.15em] text-ink-foreground/70 uppercase">Bảng mẫu</p>
            <ul className="mt-3 flex gap-2">
              {STONE_SAMPLES.map((s) => (
                <li key={s.name}>
                  <Link to={s.to} className="group block w-20">
                    <span className="block aspect-4/5 overflow-hidden rounded-[2px]">
                      <img
                        src={s.img.src}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </span>
                    <span className="mt-2 block text-xs leading-tight">{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-label="Năng lực thi công" className="border-b">
        <dl className="container-site grid grid-cols-2 gap-y-8 py-10 lg:flex lg:items-end lg:py-14">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "flex flex-col-reverse px-4 lg:flex-1 lg:px-8",
                i % 2 === 1 && "border-l",
                i > 0 && "lg:border-l",
                i === 0 && "lg:pl-0",
              )}
            >
              <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
              <dd className="font-sans font-semibold text-[1.75rem] sm:text-4xl lg:text-5xl">
                {s.value}
                {s.unit ? <span className="ml-1 text-xl text-bronze-deep">{s.unit}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-site section-space">
        <SectionHeading
          eyebrow="Dịch vụ"
          title="Chuyên sâu sơn giả đá - Không làm mảng khác"
          lead="Granite, đá hạt hay cẩm thạch đều thi công đúng quy trình chuyên nghiệp. Khảo sát tận nơi, phun mẫu thực tế và chỉ triển khai khi khách hàng đã chốt mẫu ưng ý."
        />
        <div className="mt-14 grid gap-x-6 gap-y-14 lg:grid-cols-12">
          {SERVICES.map((s) => (
            <article key={s.to} className={cn("reveal", s.className)}>
              <Link to={s.to} className="group block">
                <Frame img={s.img} className={s.ratio ?? "aspect-3/2"} />
                <h3 className="mt-5">{s.title}</h3>
                <p className="mt-1.5 text-muted-foreground">{s.line}</p>
                <span className="mt-3 inline-block text-sm font-medium underline decoration-bronze/60 underline-offset-[6px]">
                  Xem chi tiết
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container-site section-space grid gap-14 lg:grid-cols-12">
          <figure className="reveal lg:col-span-5">
            <div className="aspect-4/5 overflow-hidden rounded-[2px]">
              <img
                src={IMG.tho.src}
                alt={IMG.tho.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <SectionHeading eyebrow="Vì sao chọn songiada" title="Làm kỹ từ lớp nền" />
            <ul className="mt-10">
              {REASONS.map((r) => (
                <li
                  key={r.name}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-t py-6"
                >
                  <r.icon aria-hidden="true" strokeWidth={1.1} className="size-8 text-bronze" />
                  <div>
                    <h3 className="text-xl">{r.name}</h3>
                    <p className="mt-1.5 text-muted-foreground">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <StoneEvidence />

      <section className="container-site section-space">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Ứng dụng sơn giả đá" title="Làm ở đâu, chọn đá nào" />
          <ArrowLink to="/cong-trinh">Xem tất cả công trình</ArrowLink>
        </div>
        <ul className="mt-12 grid gap-x-6 gap-y-14 lg:grid-cols-12">
          {PROJECTS.map((p, i) => (
            <li key={p.slug} className={cn("reveal", MOSAIC[i])}>
              <Link to="/cong-trinh/$slug" params={{ slug: p.slug }} className="group block">
                <Frame img={p.image} className={i === 5 ? "aspect-3/2" : "aspect-3/2"} />
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="text-base font-semibold text-foreground">{p.name}</span>
                  <span className="project-caption">{p.stone}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">Các phương án hoàn thiện thực tế.</p>
      </section>

      <section className="border-y">
        <div className="container-site section-space">
          <SectionHeading
            eyebrow="Quy trình"
            title="Từ lúc đo tường đến ngày bàn giao"
            lead="Làm theo 5 bước. Mẫu đã duyệt là căn cứ để hai bên nghiệm thu."
          />
          <div className="mt-14">
            <ProcessTimeline />
          </div>
          <ArrowLink to="/quy-trinh-thi-cong" className="mt-10">
            Xem chi tiết quy trình
          </ArrowLink>
        </div>
      </section>

      <section className="border-t">
        <div className="container-site section-space grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          <SectionHeading
            eyebrow="HỎI TRƯỚC KHI LÀM"
            title="Những câu hỏi thường gặp trước khi thi công"
            lead={
              <>
                Chưa thấy câu của bạn, nhắn Zalo {SITE.phoneDisplay} hoặc đọc{" "}
                <Link to="/thi-cong-son-gia-da" className="text-foreground underline">
                  trang thi công sơn giả đá
                </Link>
                .
              </>
            }
          />
          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
