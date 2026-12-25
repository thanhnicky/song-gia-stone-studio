import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";

import { ARTICLES } from "@/lib/content/articles";
import { PROJECTS } from "@/lib/content/projects";
import { SITE } from "@/lib/site";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";

const BASE_URL = SITE.url;

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        const dynamic = [
          { to: "/cong-trinh/$slug", id: "/cong-trinh/$slug", slugs: PROJECTS.map((p) => p.slug) },
          { to: "/kien-thuc/$slug", id: "/kien-thuc/$slug", slugs: ARTICLES.map((a) => a.slug) },
        ] as const;
        for (const { to, id, slugs } of dynamic) {
          if (!isSitemapRouteIncluded(router.routesById[id])) continue;
          for (const slug of slugs) {
            const location = router.buildLocation({
              to,
              params: { slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, id);
            if (path) entries.push({ path });
          }
        }
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
