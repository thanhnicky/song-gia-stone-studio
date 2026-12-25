import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleDollarSign, HardHat, ShieldCheck, Sun } from "lucide-react";

import {
  ArrowLink,
  FaqList,
  Frame,
  ProcessTimeline,
  SectionHeading,
} from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { HOME_FAQS } from "@/lib/content/faqs";
import { PROJECTS } from "@/lib/content/projects";
import { STONE_SAMPLES } from "@/lib/content/services";
import { IMG } from "@/lib/images";
import { faqLd, localBusinessLd, pageHead } from "@/lib/seo";
import { SITE, STATS } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => {
    const head = pageHead({
      path: "/",
      title: "Thi công sơn giả đá biệt thự, nhà phố tại TP.HCM | songiada.com",
      description:
        "Nhà thầu sơn giả đá cho biệt thự, nhà phố cao cấp. 5 năm, hơn 150 công trình, bảo hành 3 năm. Giá 400.000 đến 600.000 đ/m².",
      jsonLd: [localBusinessLd(), faqLd(HOME_FAQS)],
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

const SERVICES = [
  {
    to: "/thi-cong-son-gia-da",
    title: "Sơn giả đá ngoại thất",
    line: "Mặt tiền, cột, cổng, tường rào nhìn như ốp đá khối.",
    img: IMG.bietThu,
    className: "lg:col-span-7",
    ratio: "aspect-4/3 lg:aspect-5/6",
  },
  {
    to: "/son-gia-da-cam-thach",
    title: "Vân cẩm thạch vẽ tay",
    line: "Sảnh, quầy lễ tân, mảng điểm trong nhà.",
    img: IMG.sanh,
    className: "lg:col-span-4 lg:col-start-9 lg:mt-32",
    ratio: "aspect-4/3 lg:aspect-3/4",
  },
  {
    to: "/son-gia-da-quan-cafe-showroom",
    title: "Quán cafe, showroom",
    line: "Chất đá ấm cho không gian bán hàng, thi công theo ca.",
    img: IMG.cafe,
    className: "lg:col-span-5 lg:col-start-2",
    ratio: "aspect-4/3",
  },
  {
    to: "/dich-vu",
    title: "Sơn hiệu ứng, giả bê tông",
    line: "Vôi mịn, bê tông mài, stucco cho nội thất.",
    img: IMG.beTong,
    className: "lg:col-span-5 lg:col-start-8 lg:mt-20",
    ratio: "aspect-4/3 lg:aspect-16/10",
  },
] as const;

const REASONS = [
  {
    icon: CircleDollarSign,
    name: "Thay đá tự nhiên, đỡ chi phí",
    text: "400.000 đến 600.000 đ/m², không phải gia cố kết cấu để đỡ đá nặng.",
  },
  {
    icon: Sun,
    name: "Giữ màu ngoài trời",
    text: "Lót kháng kiềm, hạt đá màu và phủ chống UV cho mảng hứng nắng.",
  },
  {
    icon: HardHat,
    name: "Đội thợ chuyên một nghề",
    text: "Thợ phun và thợ vẽ vân riêng, mẫu duyệt là chuẩn nghiệm thu.",
  },
  {
    icon: ShieldCheck,
    name: "Bảo hành ghi trong hợp đồng",
    text: "3 năm cho lỗi bong tróc, phồng rộp do thi công.",
  },
];

const REVIEWS = [
  {
    text: "Mẫu duyệt thế nào thì làm ra đúng vậy. Chỉ joint thẳng, hàng xóm qua hỏi có phải ốp đá không.",
    who: "Chủ biệt thự, TP. Thủ Đức",
  },
  {
    text: "Quán cần kịp khai trương nên đội làm buổi tối. Sáng ra khách vẫn ngồi bình thường.",
    who: "Chủ quán cafe, Quận 3",
  },
  {
    text: "Báo giá tách rõ từng lớp. Phát sinh chống thấm chân tường được báo trước khi làm.",
    who: "Chủ nhà phố, Bình Thạnh",
  },
];

const MOSAIC = [
  "lg:col-span-8 aspect-4/3 lg:aspect-16/10",
  "lg:col-span-4 aspect-4/3 lg:aspect-auto",
  "lg:col-span-4 aspect-4/3",
  "lg:col-span-4 aspect-4/3 lg:aspect-4/5 lg:mt-12",
  "lg:col-span-4 aspect-4/3",
  "lg:col-span-10 lg:col-start-2 aspect-4/3 lg:aspect-21/9",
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
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/45 to-ink/15" />
        <div className="container-site grid gap-10 pt-28 pb-24 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pb-20">
          <div className="max-w-3xl">
            <p className="eyebrow text-ink-foreground/85">Nhà thầu sơn giả đá cao cấp · TP.HCM</p>
            <h1 className="mt-5">Thi công sơn giả&nbsp;đá cho biệt thự &amp; công trình cao cấp</h1>
            <p className="mt-6 max-w-xl text-lg text-ink-foreground/85">
              Mặt đá liền mảng, nhẹ hơn đá ốp, giá từ 400.000 đến 600.000 đ/m². Duyệt mẫu thật trước
              khi phun, bảo hành 3 năm.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#bao-gia-form">Nhận báo giá</a>
              </Button>
              <Button asChild size="lg" variant="line-light">
                <Link to="/cong-trinh">Xem công trình</Link>
              </Button>
            </div>
          </div>
          <div className="hidden lg:block">
            <p className="text-xs tracking-[0.15em] text-ink-foreground/70 uppercase">Bảng mẫu</p>
            <ul className="mt-3 flex gap-2">
              {STONE_SAMPLES.map((s) => (
                <li key={s.name}>
                  <Link to={s.to} className="group block w-20">
                    <span className="block aspect-3/4 overflow-hidden rounded-[4px]">
                      <img
                        src={s.img.src}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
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
              <dd className="font-serif text-4xl lg:text-5xl">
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
          title="Một nghề sơn đá, bốn kiểu công trình"
          lead="Chúng tôi làm từ mặt tiền đá khối tới mảng vân trong sảnh. Mỗi loại có cách xử lý nền riêng."
        />
        <div className="mt-14 grid gap-x-6 gap-y-14 lg:grid-cols-12">
          {SERVICES.map((s) => (
            <article key={s.to} className={cn("reveal", s.className)}>
              <Link to={s.to} className="group block">
                <Frame img={s.img} className={cn("shadow-sm", s.ratio)} />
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
            <div className="aspect-4/5 overflow-hidden rounded-xl">
              <img
                src={IMG.tho.src}
                alt={IMG.tho.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <SectionHeading eyebrow="Vì sao chọn songiada" title="Đẹp bền nhờ làm kỹ từ lớp nền" />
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

      <section className="container-site section-space">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Công trình tiêu biểu" title="Nhìn chất đá trên tường thật" />
          <ArrowLink to="/cong-trinh">Xem tất cả công trình</ArrowLink>
        </div>
        <ul className="mt-12 grid gap-4 lg:grid-cols-12">
          {PROJECTS.map((p, i) => (
            <li key={p.slug} className={cn("reveal relative", MOSAIC[i])}>
              <Link
                to="/cong-trinh/$slug"
                params={{ slug: p.slug }}
                className="group absolute inset-0 block overflow-hidden rounded-lg"
              >
                <img
                  src={p.image.src}
                  alt={p.image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent px-5 pt-14 pb-4 text-ink-foreground transition-opacity lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                  <span className="block font-serif text-xl">{p.name}</span>
                  <span className="text-sm text-ink-foreground/80">{p.place}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          Ảnh và thông tin dự án đang là minh họa, sẽ được thay bằng công trình thật.
        </p>
      </section>

      <section className="border-y">
        <div className="container-site section-space">
          <SectionHeading
            eyebrow="Quy trình"
            title="Từ lúc đo tường đến lúc bàn giao"
            lead="Năm bước, có mẫu đã duyệt làm chuẩn để hai bên nghiệm thu."
          />
          <div className="mt-14">
            <ProcessTimeline />
          </div>
          <ArrowLink to="/quy-trinh-thi-cong" className="mt-10">
            Xem chi tiết quy trình
          </ArrowLink>
        </div>
      </section>

      <section className="container-site section-space">
        <SectionHeading eyebrow="Khách hàng nói" title="Chủ nhà để ý điều gì" />
        <Carousel className="mt-12" opts={{ align: "start" }} aria-label="Đánh giá khách hàng">
          <CarouselContent className="-ml-10">
            {REVIEWS.map((r) => (
              <CarouselItem key={r.who} className="pl-10 md:basis-3/5">
                <figure className="border-l border-bronze pl-7">
                  <blockquote className="font-serif text-2xl leading-snug lg:text-[1.7rem]">
                    “{r.text}”
                  </blockquote>
                  <figcaption className="mt-5 text-sm text-muted-foreground">
                    {r.who} (đánh giá mẫu)
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex gap-3">
            <CarouselPrevious className="static translate-y-0" aria-label="Đánh giá trước" />
            <CarouselNext className="static translate-y-0" aria-label="Đánh giá tiếp theo" />
          </div>
        </Carousel>
        <p className="mt-6 text-sm text-muted-foreground">
          Nội dung trên là mẫu trình bày. Đánh giá thật của khách và logo hãng sơn đối tác sẽ được bổ
          sung.
        </p>
      </section>

      <section className="border-t">
        <div className="container-site section-space grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          <SectionHeading
            eyebrow="Hỏi nhanh"
            title="Những câu chủ nhà hay hỏi"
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
