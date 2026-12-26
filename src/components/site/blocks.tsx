import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { Img } from "@/lib/images";
import { STONE_PRICES, servicePriceLabel } from "@/lib/pricing";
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

/** Khung ảnh vuông, zoom nhẹ khi hover vào nhóm cha. */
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
    <div className={cn("overflow-hidden rounded-none bg-secondary", className)}>
      <Picture
        img={img}
        priority={priority ?? false}
        className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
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
              <div className="aspect-4/5 overflow-hidden rounded-[2px] sm:aspect-3/2 lg:aspect-4/5">
                <Picture img={img} priority />
              </div>
              <figcaption className="mt-2 text-xs text-muted-foreground">Công trình thực tế</figcaption>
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
            <h3 className="font-display font-semibold text-xl">{f.q}</h3>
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

/** Quy trình 5 bước: timeline với số thứ tự trình bày bằng CSS. */
export function ProcessTimeline() {
  return (
    <ol className="process-timeline relative grid gap-8 border-l pl-7 lg:grid-cols-5 lg:gap-6 lg:border-t lg:border-l-0 lg:pl-0">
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
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-left text-base">
        <caption className="sr-only">Bảng báo giá thi công sơn giả đá tham khảo</caption>
        <thead>
          <tr className="border-b border-foreground/40 text-sm text-muted-foreground">
            <th scope="col" className="py-3 pr-4 font-medium">
              Hạng mục / Loại đá
            </th>
            <th scope="col" className="py-3 pr-4 font-medium">
              Đơn giá tham khảo
            </th>
            <th scope="col" className="py-3 font-medium">
              Ứng dụng phù hợp
            </th>
          </tr>
        </thead>
        <tbody>
          {STONE_PRICES.map((price) => (
            <tr key={price.path} className="border-b">
              <th scope="row" className="py-5 pr-4 font-sans font-semibold text-lg font-medium">
                <Link
                  to={price.path}
                  className="underline decoration-bronze underline-offset-[3px]"
                >
                  {price.name}
                </Link>
              </th>
              <td className="py-5 pr-4 whitespace-nowrap">{servicePriceLabel(price.path)}</td>
              <td className="py-5 text-muted-foreground">{price.use}</td>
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
        "inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-bronze underline-offset-[3px] hover:decoration-bronze",
        className,
      )}
    >
      {children}
      <ArrowUpRight aria-hidden="true" strokeWidth={1.25} className="size-4 text-bronze" />
    </Link>
  );
}
