import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

import { Breadcrumbs, Frame } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { PROJECT_TYPES, PROJECTS } from "@/lib/content/projects";
import { breadcrumbLd, localBusinessLd, pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

const CRUMBS = [{ name: "Công trình", path: "/cong-trinh" }];

export const Route = createFileRoute("/cong-trinh/")({
  staticData: { sitemap: true },
  validateSearch: z.object({ loai: z.string().optional() }),
  head: () =>
    pageHead({
      path: "/cong-trinh",
      title: "Công trình sơn giả đá biệt thự, nhà phố, cafe | songiada.com",
      description:
        "Hơn 150 công trình sơn giả đá đã bàn giao. Xem theo biệt thự, nhà phố, quán cafe và showroom.",
      jsonLd: [localBusinessLd(), breadcrumbLd(CRUMBS)],
    }),
  component: Projects,
});

const SPANS = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-24",
  "lg:col-span-5",
  "lg:col-span-7 lg:mt-16",
  "lg:col-span-6",
  "lg:col-span-6 lg:mt-20",
];

function Projects() {
  const { loai } = Route.useSearch();
  const list = loai ? PROJECTS.filter((p) => p.type === loai) : PROJECTS;
  const chip = (active: boolean) =>
    cn(
      "border-b-2 pb-1 text-base",
      active
        ? "border-bronze text-foreground"
        : "border-transparent text-muted-foreground hover:text-foreground",
    );

  return (
    <>
      <div className="container-site pt-8 pb-20">
        <Breadcrumbs crumbs={CRUMBS} />
        <h1 className="mt-12 max-w-3xl">Công trình sơn giả đá</h1>
        <p className="mt-5 max-w-2xl text-lg">
          Trong 5 năm, songiada.com đã bàn giao hơn 150 công trình với hơn 10.000 m² bề mặt. Chọn
          loại công trình để xem chất đá gần với nhà bạn.
        </p>
        <nav aria-label="Lọc công trình" className="mt-10 flex flex-wrap gap-7 border-b pb-3">
          <Link to="/cong-trinh" search={{}} className={chip(!loai)}>
            Tất cả
          </Link>
          {PROJECT_TYPES.map((t) => (
            <Link
              key={t.value}
              to="/cong-trinh"
              search={{ loai: t.value }}
              className={chip(loai === t.value)}
            >
              {t.label}
            </Link>
          ))}
        </nav>
        <ul className="mt-12 grid gap-x-6 gap-y-12 lg:grid-cols-12">
          {list.map((p, i) => (
            <li key={p.slug} className={SPANS[i % SPANS.length]}>
              <Link to="/cong-trinh/$slug" params={{ slug: p.slug }} className="group block">
                <Frame img={p.image} className="aspect-4/3" priority={i < 2} />
                <h2 className="mt-4 text-2xl">{p.name}</h2>
                <p className="text-muted-foreground">
                  {p.place} · {p.stone}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted-foreground">
          Ảnh và thông tin từng dự án trên trang đang là minh họa, chờ thay bằng công trình thật.
        </p>
      </div>
      <CtaBand />
    </>
  );
}
