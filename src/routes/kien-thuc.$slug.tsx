import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { ArrowLink, Breadcrumbs } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { ARTICLES } from "@/lib/content/articles";
import { SUB_PAGES } from "@/lib/content/services";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { SITE } from "@/lib/site";

const crumbsFor = (slug: string, title: string) => [
  { name: "Kiến thức", path: "/kien-thuc" },
  { name: title, path: `/kien-thuc/${slug}` },
];

export const Route = createFileRoute("/kien-thuc/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const article = ARTICLES.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData: a }) =>
    a
      ? pageHead({
          path: `/kien-thuc/${a.slug}`,
          title: `${a.title} | songiada.com`,
          description: a.answer.slice(0, 158),
          type: "article",
          jsonLd: [
            {
              "@type": "Article",
              headline: a.title,
              description: a.answer,
              dateModified: SITE.updatedISO,
              author: { "@type": "Organization", name: SITE.name },
              publisher: { "@type": "Organization", name: SITE.name },
              mainEntityOfPage: `${SITE.url}/kien-thuc/${a.slug}`,
            },
            breadcrumbLd(crumbsFor(a.slug, a.title)),
          ],
        })
      : { meta: [{ title: "Không tìm thấy bài viết" }, { name: "robots", content: "noindex" }] },
  component: ArticlePage,
  errorComponent: () => <p className="container-site py-24">Chưa tải được bài viết này.</p>,
  notFoundComponent: () => (
    <div className="container-site py-24">
      <h1>Không tìm thấy bài viết</h1>
      <ArrowLink to="/kien-thuc" className="mt-6">
        Về trang kiến thức
      </ArrowLink>
    </div>
  ),
});

function ArticlePage() {
  const a = Route.useLoaderData();
  return (
    <>
      <article className="container-site pt-8 pb-20">
        <Breadcrumbs crumbs={crumbsFor(a.slug, a.title)} />
        <header className="mt-12 max-w-3xl">
          <p className="eyebrow">{a.question}</p>
          <h1 className="mt-4">{a.title}</h1>
          <p className="mt-6 text-xl leading-relaxed">{a.answer}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Cập nhật <time dateTime={SITE.updatedISO}>{SITE.updatedLabel}</time>
          </p>
        </header>
        <img
          src={a.image.src}
          alt={a.image.alt}
          className="mt-12 aspect-4/3 w-full rounded-[2px] object-cover lg:aspect-21/9"
        />
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            {a.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-3xl">{s.heading}</h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-5">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <aside className="h-fit border-t border-bronze pt-6 lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">Đọc tiếp</p>
            <ul className="mt-4 space-y-3">
              <li>
                <Link to="/thi-cong-son-gia-da" className="underline underline-offset-4">
                  Thi công sơn giả đá
                </Link>
              </li>
              <li>
                <Link to={a.related} className="underline underline-offset-4">
                  {SUB_PAGES[a.related].h1}
                </Link>
              </li>
              {ARTICLES.filter((x) => x.slug !== a.slug)
                .slice(0, 3)
                .map((x) => (
                  <li key={x.slug}>
                    <Link
                      to="/kien-thuc/$slug"
                      params={{ slug: x.slug }}
                      className="hover:underline"
                    >
                      {x.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </aside>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
