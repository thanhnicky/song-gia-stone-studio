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

      {p.specs ? (
        <section className="border-t">
          <div className="container-site section-space grid gap-10 lg:grid-cols-12">
            <h2 className="lg:col-span-4">Thông số kỹ thuật</h2>
            <dl className="lg:col-span-7 lg:col-start-6">
              {p.specs.map((s) => (
                <div
                  key={s.name}
                  className="border-t py-5 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6"
                >
                  <dt className="font-sans font-semibold text-xl">{s.name}</dt>
                  <dd className="mt-1 text-muted-foreground sm:mt-0">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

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
                <Frame img={img} className={i === 0 ? "aspect-3/2 lg:aspect-4/5" : "aspect-3/2"} />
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
          <p className="mt-6 text-sm text-muted-foreground">Phương án hoàn thiện thực tế.</p>
        </div>
      </section>

      {(path === "/son-cot-gia-da" || path === "/son-gia-da-mat-tien" || path === "/son-gia-da-biet-thu") && (
        <section className="border-t bg-secondary">
          <div className="container-site section-space">
            <h2>Các hệ sơn khuyên dùng</h2>
            <p className="mt-4 text-muted-foreground">
              {path === "/son-cot-gia-da" && "Chọn hệ sơn phù hợp với kiến trúc của ngôi nhà"}
              {path === "/son-gia-da-mat-tien" && "Chọn hệ sôn chịu nắng tốt cho mặt tiền"}
              {path === "/son-gia-da-biet-thu" && "Chọn hệ sơn theo phong cách kiến trúc"}
            </p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {(path === "/son-cot-gia-da" || path === "/son-gia-da-biet-thu") && (
                <li className="border-t pt-4">
                  <Link to="/son-gia-da-cam-thach" className="group block">
                    <h3 className="text-lg font-semibold group-hover:text-bronze-deep transition-colors">
                      Sơn giả đá cẩm thạch (Marble)
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {path === "/son-cot-gia-da" ? "Cho biệt thự tân cổ điển, sảnh, vách điểm nhấn" : "Cho sảnh, vách điểm nhấn, trần vòm"}
                    </p>
                  </Link>
                </li>
              )}
              <li className="border-t pt-4">
                <Link to="/son-gia-da-hoa-cuong" className="group block">
                  <h3 className="text-lg font-semibold group-hover:text-bronze-deep transition-colors">
                    Sơn giả đá hoa cương (Granite)
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {path === "/son-cot-gia-da" ? "Cho nhà hiện đại, mặt tiền, tường rào" : "Chịu nắng tốt, độ chân thực cao"}
                  </p>
                </Link>
              </li>
              <li className="border-t pt-4">
                <Link to="/son-gia-da-hat" className="group block">
                  <h3 className="text-lg font-semibold group-hover:text-bronze-deep transition-colors">
                    Sơn giả đá hạt tự nhiên
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {path === "/son-cot-gia-da" ? "Giá tiết kiệm, bền màu ngoài trời" : "Bền màu, tối ưu chi phí"}
                  </p>
                </Link>
              </li>
            </ul>
          </div>
        </section>
      )}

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

      <CtaBand service={`sơn giả đá ${p.crumb.toLowerCase()}`} />
    </>
  );
}
