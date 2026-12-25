import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { ArrowLink, Breadcrumbs } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { PROJECTS } from "@/lib/content/projects";
import { breadcrumbLd, pageHead } from "@/lib/seo";

const crumbsFor = (slug: string, name: string) => [
  { name: "Công trình", path: "/cong-trinh" },
  { name, path: `/cong-trinh/${slug}` },
];

export const Route = createFileRoute("/cong-trinh/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData: p }) =>
    p
      ? pageHead({
          path: `/cong-trinh/${p.slug}`,
          title: `${p.name}, phương án sơn giả đá | songiada.com`,
          image: p.image.src,
          description: `Tham khảo ${p.stone.toLowerCase()} cho ${p.name.toLowerCase()}. Cách chọn mẫu và lưu ý xử lý nền trước khi thi công.`,
          jsonLd: [breadcrumbLd(crumbsFor(p.slug, p.name))],
        })
      : { meta: [{ title: "Không tìm thấy công trình" }, { name: "robots", content: "noindex" }] },
  component: ProjectDetail,
  errorComponent: () => <p className="container-site py-24">Chưa tải được công trình này.</p>,
  notFoundComponent: () => (
    <div className="container-site py-24">
      <h1>Không tìm thấy công trình</h1>
      <ArrowLink to="/cong-trinh" className="mt-6">
        Về danh sách công trình
      </ArrowLink>
    </div>
  ),
});

function ProjectDetail() {
  const p = Route.useLoaderData();
  const facts = [
    ["Địa điểm", p.place],
    ["Diện tích", p.area],
    ["Loại sơn", p.stone],
    ["Thời gian", p.duration],
  ];
  const others = PROJECTS.filter((x) => x.slug !== p.slug && x.type === p.type).slice(0, 2);

  return (
    <>
      <article className="container-site pt-8 pb-20">
        <Breadcrumbs crumbs={crumbsFor(p.slug, p.name)} />
        <h1 className="mt-12 max-w-3xl">{p.name}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Ảnh minh họa phương án hoàn thiện.</p>

        {p.before ? (
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              { label: "Trước khi sơn", img: p.before },
              { label: "Sau khi hoàn thiện", img: p.image },
            ].map((x) => (
              <figure key={x.label}>
                <img
                  src={x.img.src}
                  alt={x.img.alt}
                  className="aspect-3/2 w-full rounded-[2px] object-cover"
                />
                <figcaption className="mt-2 text-sm">{x.label}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <img
            src={p.image.src}
            alt={p.image.alt}
            className="mt-10 max-h-[80vh] w-full rounded-[2px] object-cover"
          />
        )}

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <dl className="lg:col-span-4">
            {facts
              .filter(([, v]) => Boolean(v))
              .map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-t py-3">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
          </dl>
          <div className="lg:col-span-7 lg:col-start-6">
            <h2>Gợi ý thi công</h2>
            <p className="mt-5 text-lg">{p.solution}</p>
            <div className="mt-8 flex flex-wrap gap-8">
              <ArrowLink to="/thi-cong-son-gia-da">Thi công sơn giả đá</ArrowLink>
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to="/cong-trinh/$slug"
                  params={{ slug: o.slug }}
                  className="text-sm underline underline-offset-4"
                >
                  {o.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
