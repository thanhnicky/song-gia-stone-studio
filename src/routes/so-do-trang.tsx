import { createFileRoute, Link } from "@tanstack/react-router";

import { Breadcrumbs } from "@/components/site/blocks";
import { ARTICLES } from "@/lib/content/articles";
import { PROJECTS } from "@/lib/content/projects";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { NAV, SILO_LINKS } from "@/lib/site";

const CRUMBS = [{ name: "Sơ đồ trang", path: "/so-do-trang" }];

export const Route = createFileRoute("/so-do-trang")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/so-do-trang",
      title: "Sơ đồ trang | songiada.com",
      description: "Toàn bộ trang dịch vụ, công trình và bài viết kiến thức trên songiada.com.",
      jsonLd: [breadcrumbLd(CRUMBS)],
    }),
  component: HtmlSitemap,
});

function HtmlSitemap() {
  const link = "hover:underline";
  return (
    <div className="container-site pt-8 pb-24">
      <Breadcrumbs crumbs={CRUMBS} />
      <h1 className="mt-12">Sơ đồ trang</h1>
      <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-2xl">Trang chính</h2>
          <ul className="mt-5 space-y-2">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/quy-trinh-thi-cong" className={link}>
                Quy trình thi công
              </Link>
            </li>
            <li>
              <Link to="/lien-he" className={link}>
                Liên hệ
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl">Sơn giả đá</h2>
          <ul className="mt-5 space-y-2">
            {SILO_LINKS.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl">Công trình</h2>
          <ul className="mt-5 space-y-2">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <Link to="/cong-trinh/$slug" params={{ slug: p.slug }} className={link}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl">Kiến thức</h2>
          <ul className="mt-5 space-y-2">
            {ARTICLES.map((a) => (
              <li key={a.slug}>
                <Link to="/kien-thuc/$slug" params={{ slug: a.slug }} className={link}>
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
