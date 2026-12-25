import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { Img } from "@/lib/images";
import { PRICE_RANGE_LABEL, STONE_TYPES } from "@/lib/pricing";
import { PROCESS_STEPS } from "@/lib/content/services";
import type { Crumb, Faq } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Picture({
  img,
  className,
  priority = false,
  sizes,
}: {
  img: Img;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <img
      src={img.src}
      alt={img.alt}
      width={img.w}
      height={img.h}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

/** Khung ảnh bo 8px, zoom rất nhẹ khi hover vào nhóm cha. */
export function Frame({
  img,
  className,
  priority,
}: {
  img: Img;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("overflow-hidden rounded-lg bg-secondary", className)}>
      <Picture
        img={img}
        priority={priority ?? false}
        className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4">{title}</h2>
      {lead ? <p className="mt-5 text-muted-foreground">{lead}</p> : null}
    </div>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Đường dẫn" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-x-2">
        <li>
          <Link to="/" className="hover:text-foreground">
            Trang chủ
          </Link>
        </li>
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className="text-foreground">
                {c.name}
              </span>
            ) : (
              <a href={c.path} className="hover:text-foreground">
                {c.name}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Đầu trang con: chữ trước, ảnh sau, lệch nhau có chủ ý. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  answer,
  img,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  answer: string;
  img?: Img;
  children?: ReactNode;
}) {
  return (
    <header className="border-b">
      <div className="container-site pt-8 pb-14 lg:pb-20">
        <Breadcrumbs crumbs={crumbs} />
        <div
          className={cn(
            "mt-10 grid gap-10 lg:mt-16",
            img && "lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16",
          )}
        >
          <div className={cn(!img && "max-w-3xl")}>
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5">{title}</h1>
            <p className="mt-6 text-lg leading-relaxed">{answer}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              Cập nhật <time dateTime={SITE.updatedISO}>{SITE.updatedLabel}</time>
            </p>
            {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
          </div>
          {img ? (
            <figure>
              <div className="aspect-4/5 overflow-hidden rounded-xl sm:aspect-4/3 lg:aspect-4/5">
                <Picture img={img} priority />
              </div>
              <figcaption className="mt-2 text-xs text-muted-foreground">Ảnh minh họa</figcaption>
            </figure>
          ) : null}
        </div>
      </div>
    </header>
  );
}

export function QuoteButtons({ light = false }: { light?: boolean }) {
  return (
    <>
      <Button asChild size="lg">
        <a href="#bao-gia-form">Nhận báo giá</a>
      </Button>
      <Button asChild size="lg" variant={light ? "line-light" : "line"}>
        <a href={SITE.phoneHref}>Gọi {SITE.phoneDisplay}</a>
      </Button>
    </>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t">
      {faqs.map((f) => (
        <details key={f.q} className="group border-b">
          <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-start gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="font-serif text-xl">{f.q}</h3>
            <Plus
              aria-hidden="true"
              strokeWidth={1.25}
              className="mt-1 size-5 shrink-0 text-bronze transition-transform group-open:rotate-45"
            />
          </summary>
          <p className="max-w-2xl pb-6 text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Quy trình 5 bước: đường kẻ ngang với mốc hình thoi, không đánh số. */
export function ProcessTimeline() {
  return (
    <ol className="relative grid gap-8 border-l pl-7 lg:grid-cols-5 lg:gap-6 lg:border-t lg:border-l-0 lg:pl-0">
      {PROCESS_STEPS.map((s, i) => (
        <li key={s.name} className={cn("relative lg:pt-10", i % 2 === 1 && "lg:pt-20")}>
          <span
            aria-hidden="true"
            className="absolute top-2 -left-[33px] size-2.5 rotate-45 bg-bronze lg:-top-[5px] lg:left-0"
          />
          <h3 className="text-xl">{s.name}</h3>
          <p className="mt-2 text-base text-muted-foreground">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function PriceTable() {
  const rows: Record<(typeof STONE_TYPES)[number], { use: string; factor: string }> = {
    "Đá hạt": { use: "Tường rào, cổng, mặt tiền", factor: "Cỡ hạt, số màu" },
    "Đá cẩm thạch": { use: "Sảnh, quầy, mảng điểm", factor: "Độ phức tạp vân, độ bóng" },
    "Giả granite": { use: "Chân đế, cột, mặt tiền", factor: "Mật độ joint, chiều cao" },
    Terrazzo: { use: "Cafe, showroom, trang trí", factor: "Cỡ mảnh đá, phủ bảo vệ" },
  };
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-base">
        <caption className="sr-only">Bảng giá thi công sơn giả đá theo m²</caption>
        <thead>
          <tr className="border-b border-foreground/40 text-sm text-muted-foreground">
            <th scope="col" className="py-3 pr-4 font-medium">
              Loại sơn
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Vị trí hợp
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Yếu tố đổi giá
            </th>
            <th scope="col" className="py-3 text-right font-medium">
              Đơn giá thi công
            </th>
          </tr>
        </thead>
        <tbody>
          {STONE_TYPES.map((t) => (
            <tr key={t} className="border-b">
              <th scope="row" className="py-4 pr-4 font-serif text-lg font-medium">
                {t}
              </th>
              <td className="py-4 pr-4">{rows[t].use}</td>
              <td className="py-4 pr-4 text-muted-foreground">{rows[t].factor}</td>
              <td className="py-4 text-right whitespace-nowrap">{PRICE_RANGE_LABEL}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ArrowLink({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-bronze/50 underline-offset-[6px] hover:decoration-bronze",
        className,
      )}
    >
      {children}
      <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4 text-bronze" />
    </Link>
  );
}
