import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { FloatingContact, Footer } from "../components/site/Footer";
import { Header } from "../components/site/Header";
import { Button } from "../components/ui/button";

function NotFoundComponent() {
  return (
    <div className="container-site py-32">
      <p className="eyebrow">Lỗi 404</p>
      <h1 className="mt-4">Không tìm thấy trang này</h1>
      <p className="mt-4 text-muted-foreground">Đường dẫn đã đổi hoặc không còn tồn tại.</p>
      <Button asChild size="lg" className="mt-8">
        <Link to="/">Về trang chủ</Link>
      </Button>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="container-site py-32">
      <h1>Trang chưa tải được</h1>
      <p className="mt-4 text-muted-foreground">Bạn thử tải lại hoặc quay về trang chủ.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button
          size="lg"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Thử lại
        </Button>
        <Button asChild size="lg" variant="line">
          <a href="/">Về trang chủ</a>
        </Button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "songiada.com | Thi công sơn giả đá" },
      {
        name: "description",
        content: "Nhà thầu thi công sơn giả đá cho biệt thự, nhà phố tại TP.HCM.",
      },
      { property: "og:site_name", content: "songiada.com" },
      { property: "og:locale", content: "vi_VN" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#FAFAF7" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Lora:wght@400;500;600&display=swap&subset=vietnamese",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
    scripts: [
      {
        src: "https://www.googletagmanager.com/gtag/js?id=G-LER794SQY5",
        async: true,
      },
      {
        children: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-LER794SQY5');
        `,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const a = target?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (!href.includes("zalo.me") && !href.startsWith("tel:")) return;
      const w = window as Window & {
        gtag?: (...args: unknown[]) => void;
      };
      w.gtag?.("event", "cta_click", {
        cta_type: href.includes("zalo.me") ? "zalo" : "call",
        cta_location: a?.getAttribute("data-cta") ?? "unknown",
        page_location: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <main>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <Footer />
      <FloatingContact />
    </QueryClientProvider>
  );
}
