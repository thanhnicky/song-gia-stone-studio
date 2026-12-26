import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import logoLight from "@/assets/songiada-logo-ngang-mau.png.asset.json";
import logoDark from "@/assets/songiada-logo-ngang-nen-toi.png.asset.json";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV, SILO_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <img
      src={dark ? logoDark.url : logoLight.url}
      alt="songiada.com"
      width={1000}
      height={200}
      className={cn("block h-auto w-[180px] shrink-0 object-contain", className)}
    />
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "site-header sticky top-0 z-40 border-b",
        scrolled ? "bg-ink text-ink-foreground" : "border-transparent bg-background",
      )}
    >
      <div className="container-site flex h-18 max-w-[1280px] items-center justify-between gap-6">
        <Link to="/" aria-label="songiada.com, về trang chủ" className="shrink-0 py-3 pr-4">
          <Logo dark={scrolled} />
        </Link>
        <nav aria-label="Menu chính" className="hidden xl:block">
          <ul className="flex gap-4 text-[0.92rem]">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className={cn(
                    "border-b border-transparent py-1 whitespace-nowrap",
                    scrolled
                      ? "text-ink-foreground/85 hover:text-ink-foreground"
                      : "text-foreground/75 hover:text-foreground",
                  )}
                  activeProps={{ className: "!border-primary !text-primary" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={SITE.phoneHref}
            className={cn(
              "hidden items-center gap-2 text-sm font-medium whitespace-nowrap md:flex xl:hidden 2xl:flex",
              scrolled && "text-ink-foreground",
            )}
          >
            <Phone aria-hidden="true" strokeWidth={1.25} className="size-4 text-bronze" />
            {SITE.phoneDisplay}
          </a>
          <Button asChild className="hidden h-12 px-5 sm:inline-flex">
            <Link to="/lien-he">Nhận báo giá</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                className={cn(
                  "xl:hidden",
                  scrolled &&
                    "text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground",
                )}
                aria-label="Mở menu"
              >
                <Menu strokeWidth={1.25} className="!size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="flex w-full max-w-none flex-col overflow-y-auto border-0 px-6 sm:max-w-none"
            >
              <SheetTitle>
                <Logo />
              </SheetTitle>
              <nav aria-label="Menu di động" className="mt-6">
                <ul className="border-t">
                  {NAV.map((item) => (
                    <li key={item.to} className="border-b">
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        activeOptions={{ exact: item.to === "/" }}
                        className="block py-4 font-sans font-semibold text-2xl"
                        activeProps={{ className: "text-bronze-deep" }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-label="Sáu dịch vụ sơn giả đá" className="mt-6">
                <p className="eyebrow">Sơn giả đá</p>
                <ul className="mt-4 space-y-3">
                  {SILO_LINKS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className="text-base underline decoration-bronze/40 underline-offset-4"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto grid gap-3 pt-6">
                <Button asChild size="lg">
                  <Link to="/lien-he" onClick={() => setOpen(false)}>
                    Nhận báo giá
                  </Link>
                </Button>
                <Button asChild size="lg" variant="line">
                  <a href={SITE.phoneHref}>Gọi {SITE.phoneDisplay}</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
