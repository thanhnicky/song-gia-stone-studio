import { createFileRoute, Link } from "@tanstack/react-router";

import { Breadcrumbs, Frame } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { ARTICLES } from "@/lib/content/articles";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { SITE } from "@/lib/site";

const CRUMBS = [{ name: "Kiến thức", path: "/kien-thuc" }];

export const Route = createFileRoute("/kien-thuc/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/kien-thuc",
      title: "Kiến thức sơn giả đá: giá, độ bền, chọn màu | songiada.com",
      description:
        "Trả lời thẳng các câu hỏi về sơn giả đá: độ bền, tuổi thọ, chọn màu, bảo dưỡng, so với đá thật, cách tính giá.",
      jsonLd: [breadcrumbLd(CRUMBS)],
    }),
  component: Knowledge,
});

function Knowledge() {
  const [lead, ...rest] = ARTICLES;
  return (
    <>
      <div className="container-site pt-8 pb-20">
        <Breadcrumbs crumbs={CRUMBS} />
        <h1 className="mt-12">Kiến thức sơn giả đá</h1>
        {lead ? (
          <Link
            to="/kien-thuc/$slug"
            params={{ slug: lead.slug }}
            className="group mt-12 grid gap-8 lg:grid-cols-12 lg:items-end"
          >
            <Frame img={lead.image} className="aspect-3/2 lg:col-span-7" priority />
            <div className="lg:col-span-5">
              <p className="eyebrow">{lead.question}</p>
              <h2 className="mt-3">{lead.title}</h2>
              <p className="mt-4 text-muted-foreground">{lead.answer}</p>
            </div>
          </Link>
        ) : null}
        <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => (
            <li key={a.slug}>
              <Link
                to="/kien-thuc/$slug"
                params={{ slug: a.slug }}
                className="group block"
              >
                <Frame img={a.image} className="aspect-3/2" />
                <p className="eyebrow mt-4">{a.question}</p>
                <h3 className="mt-2 line-clamp-2 text-xl group-hover:text-bronze-deep">
                  {a.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{a.answer}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <CtaBand />
    </>
  );
}
