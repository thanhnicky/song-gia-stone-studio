import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";

import { ARTICLES } from "@/lib/content/articles";
import { SILO_LINKS, SITE } from "@/lib/site";

import { Logo } from "./Header";

const linkClass = "text-ink-foreground/75 hover:text-ink-foreground";

export function Footer() {
  return (
    <footer className="border-t border-ink-foreground/10 bg-ink text-[0.95rem] text-ink-foreground">
      <div className="container-site grid gap-12 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-[4fr_3fr_3fr_4fr] lg:gap-10">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-ink-foreground/70">
            Đơn vị thi công sơn giả đá songiada.com. Nhận thầu trực tiếp cho biệt thự, nhà phố và
            công trình thương mại.
          </p>
          <address className="mt-5 space-y-1 not-italic">
            {SITE.address ? <p>{SITE.address}</p> : <p>Khu vực thi công: {SITE.area}</p>}
            <p>
              <a href={SITE.phoneHref} className="text-bronze-light">
                {SITE.phoneDisplay}
              </a>
            </p>
            {SITE.email ? (
              <p>
                <a href={`mailto:${SITE.email}`} className={linkClass}>
                  {SITE.email}
                </a>
              </p>
            ) : null}
          </address>
        </div>
        <nav aria-label="Dịch vụ sơn giả đá">
          <p className="eyebrow text-bronze-light">Sơn giả đá</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link to="/thi-cong-son-gia-da" className={linkClass}>
                Thi công sơn giả đá
              </Link>
            </li>
            {SILO_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Kiến thức">
          <p className="eyebrow text-bronze-light">Kiến thức</p>
          <ul className="mt-4 space-y-2.5">
            {ARTICLES.slice(0, 5).map((a) => (
              <li key={a.slug}>
                <Link to="/kien-thuc/$slug" params={{ slug: a.slug }} className={linkClass}>
                  {a.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/quy-trinh-thi-cong" className={linkClass}>
                Quy trình thi công
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow text-bronze-light">Giờ làm việc</p>
          <p className="mt-4">{SITE.hoursNote}</p>
          <p className="mt-2">
            <a href={SITE.zaloHref} target="_blank" rel="noreferrer" className={linkClass}>
              Zalo {SITE.phoneDisplay}
            </a>
          </p>
          <iframe
            title="Bản đồ khu vực phục vụ tại TP. Hồ Chí Minh"
            src={SITE.mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-5 h-40 w-full rounded-lg border-0 grayscale"
          />
        </div>
      </div>
      <div className="container-site flex flex-wrap items-center justify-between gap-3 border-t border-ink-foreground/10 py-6 pb-28 text-sm text-ink-foreground/60 sm:pb-6 sm:pr-48">
        <p>© 2026 {SITE.name}</p>
        <ul className="flex flex-wrap gap-5">
          <li>
            <Link to="/chinh-sach-bao-mat" className="hover:text-ink-foreground">
              Chính sách bảo mật
            </Link>
          </li>
          <li>
            <Link to="/dieu-khoan" className="hover:text-ink-foreground">
              Điều khoản
            </Link>
          </li>
          <li>
            <Link to="/so-do-trang" className="hover:text-ink-foreground">
              Sơ đồ trang
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export function FloatingContact() {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2">
      <a
        href={SITE.zaloHref}
        target="_blank"
        rel="noreferrer"
        className="flex h-12 items-center gap-2 rounded-full border bg-background px-4 text-sm font-semibold shadow-md hover:border-bronze"
      >
        <MessageCircle aria-hidden="true" strokeWidth={1.25} className="size-5 text-bronze" />
        Zalo
      </a>
      <a
        href={SITE.phoneHref}
        aria-label={`Gọi hotline ${SITE.phoneDisplay}`}
        className="flex h-12 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-md hover:bg-bronze-deep"
      >
        <Phone aria-hidden="true" strokeWidth={1.5} className="size-5" />
        <span className="hidden sm:inline">{SITE.phoneDisplay}</span>
        <span className="sm:hidden">Gọi</span>
      </a>
    </div>
  );
}
