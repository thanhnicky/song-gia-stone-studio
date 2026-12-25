import { Link } from "@tanstack/react-router";

import { PROJECTS } from "@/lib/content/projects";
import { SUB_PAGES } from "@/lib/content/services";
import { servicePriceLabel } from "@/lib/pricing";
import { breadcrumbLd, faqLd, localBusinessLd, pageHead, serviceLd } from "@/lib/seo";
import type { SiloPath } from "@/lib/site";

import { ArrowLink, FaqList, Frame, PageHero, QuoteButtons } from "./blocks";
import { CtaBand } from "./CtaBand";

const crumbsFor = (path: SiloPath) => [
  { name: "Thi công sơn giả đá", path: "/thi-cong-son-gia-da" },
  { name: SUB_PAGES[path].crumb, path },
];

export function subPageHead(path: SiloPath) {
  const p = SUB_PAGES[path];
  return pageHead({
    path,
    title: p.title,
    description: p.description,
    image: p.hero.src,
    jsonLd: [
      localBusinessLd(),
      serviceLd(p.h1, p.description, path),
      faqLd(p.faqs),
      breadcrumbLd(crumbsFor(path)),
    ],
  });
}

export function SubServicePage({ path }: { path: SiloPath }) {
  const p = SUB_PAGES[path];
  return (
    <>
      <PageHero
        crumbs={crumbsFor(path)}
        eyebrow="Sơn giả đá"
        title={p.h1}
        answer={p.answer}
        img={p.hero}
      >
        <QuoteButtons />
      </PageHero>

      <section className="container-site section-space grid gap-12 lg:grid-cols-12">
        <h2 className="lg:col-span-4">Đặc điểm</h2>
        <ul className="lg:col-span-7 lg:col-start-6">
          {p.traits.map((t) => (
            <li key={t.name} className="border-t py-6">
              <h3 className="text-xl">{t.name}</h3>
              <p className="mt-2 text-muted-foreground">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-secondary">
        <div className="container-site section-space">
          <h2>Quy trình riêng</h2>
          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {p.steps.map((s, i) => (
              <li
                key={s.name}
                className={`border-t border-bronze pt-5 ${i % 2 === 1 ? "lg:mt-14" : ""}`}
              >
                <h3 className="text-xl">{s.name}</h3>
                <p className="mt-2 text-base text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-site section-space grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2>Báo giá</h2>
          <p className="mt-6 font-sans font-semibold text-3xl text-bronze-deep">
            {servicePriceLabel(path)}
          </p>
          <p className="mt-4">{p.priceNote}</p>
          <ul className="mt-6 border-t">
            {p.priceFactors.map((f) => (
              <li key={f} className="border-b py-3">
                {f}
              </li>
            ))}
          </ul>
          <ArrowLink to="/bao-gia" className="mt-8">
            Xem bảng giá và cách tính
          </ArrowLink>
        </div>
        <div>
          <h2>Lưu ý kỹ thuật</h2>
          <ul className="mt-6 space-y-5">
            {p.notes.map((n) => (
              <li key={n} className="border-l border-bronze pl-5">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t">
        <div className="container-site section-space">
          <h2>Công trình mẫu</h2>
          <ul className="mt-12 grid gap-4 lg:grid-cols-12">
            {p.gallery.map((img, i) => {
              const project = PROJECTS.find((x) => x.image.src === img.src);
              const frame = (
                <Frame img={img} className={i === 0 ? "aspect-4/3 lg:aspect-4/5" : "aspect-4/3"} />
              );
              return (
                <li
                  key={img.src}
                  className={
                    ["lg:col-span-5", "lg:col-span-4 lg:mt-24", "lg:col-span-3 lg:mt-8"][i]
                  }
                >
                  {project ? (
                    <Link
                      to="/cong-trinh/$slug"
                      params={{ slug: project.slug }}
                      className="group block"
                    >
                      {frame}
                      <p className="mt-3 text-sm">{project.name}</p>
                    </Link>
                  ) : (
                    <div className="group">{frame}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">Ảnh minh họa phương án hoàn thiện.</p>
        </div>
      </section>

      <section className="border-t">
        <div className="container-site section-space grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          <h2>Hỏi đáp</h2>
          <FaqList faqs={p.faqs} />
        </div>
      </section>

      <nav aria-label="Trang liên quan" className="border-t">
        <div className="container-site flex flex-wrap gap-x-10 gap-y-4 py-10">
          <ArrowLink to="/thi-cong-son-gia-da">Tổng quan thi công sơn giả đá</ArrowLink>
          {p.related.map((r) => (
            <ArrowLink key={r} to={r}>
              {SUB_PAGES[r].h1}
            </ArrowLink>
          ))}
        </div>
      </nav>

      <CtaBand />
    </>
  );
}
