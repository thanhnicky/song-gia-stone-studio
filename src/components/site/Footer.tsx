import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";

import { ARTICLES } from "@/lib/content/articles";
import { SILO_LINKS, SITE } from "@/lib/site";

import { Logo } from "./Header";

const linkClass = "text-foreground/75 hover:text-foreground";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary text-[0.95rem] text-foreground">
      <div className="container-site grid gap-12 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-[4fr_3fr_3fr_4fr] lg:gap-10">
        <div>
          <Logo className="w-[210px]" />
          <p className="mt-4 max-w-xs text-foreground/70">
            songiada.com nhận sơn giả đá cho biệt thự, nhà phố và công trình thương mại với đội ngũ
            chuyên nghiệp.
          </p>
          <address className="mt-5 space-y-1 not-italic">
            {SITE.address ? <p>{SITE.address}</p> : <p>Khu vực thi công: {SITE.area}</p>}
            <p>
              <a href={SITE.phoneHref} className="text-bronze-deep">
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
          <p className="eyebrow text-bronze-deep">Sơn giả đá</p>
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
          <p className="eyebrow text-bronze-deep">Kiến thức</p>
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
          <p className="eyebrow text-bronze-deep">Giờ làm việc</p>
          <p className="mt-4">{SITE.hoursNote}</p>
          <p className="mt-2">
            <a href={SITE.zaloHref} target="_blank" rel="noreferrer" data-cta="footer_zalo" className={linkClass}>
              Zalo {SITE.phoneDisplay}
            </a>
          </p>
          <iframe
            title="Bản đồ khu vực phục vụ tại TP. Hồ Chí Minh"
            src={SITE.mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-5 h-40 w-full rounded-none border-0 grayscale"
          />
        </div>
      </div>
      <div className="container-site flex flex-wrap items-center justify-between gap-3 border-t border-border py-6 text-sm text-foreground/60">
        <p>© {SITE.name}</p>
        <ul className="flex flex-wrap gap-5">
          <li>
            <Link to="/chinh-sach-bao-mat" className="hover:text-foreground">
              Chính sách bảo mật
            </Link>
          </li>
          <li>
            <Link to="/dieu-khoan" className="hover:text-foreground">
              Điều khoản
            </Link>
          </li>
          <li>
            <Link to="/so-do-trang" className="hover:text-foreground">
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
    <div className="contact-rail">
      <a
        href={SITE.zaloHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Zalo"
        data-cta="floating_zalo"
        className="contact-control border border-border bg-background text-sm font-medium text-foreground hover:bg-secondary"
      >
        <MessageCircle aria-hidden="true" strokeWidth={1.25} className="size-5" />
        <span className="contact-label">Zalo</span>
      </a>
      <a
        href={SITE.phoneHref}
        aria-label={`Gọi hotline ${SITE.phoneDisplay}`}
        data-cta="floating_call"
        className="contact-control bg-primary text-sm font-medium text-primary-foreground hover:bg-bronze-deep"
      >
        <Phone aria-hidden="true" strokeWidth={1.25} className="size-5" />
        <span className="contact-label">{SITE.phoneDisplay}</span>
      </a>
    </div>
  );
}
