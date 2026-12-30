import { SITE } from "@/lib/site";

import { ZaloTemplate } from "./ZaloTemplate";

const STEPS = [
  "Gửi ảnh bề mặt cần thi công và kích thước qua Zalo",
  "Nhận tư vấn hệ sơn phù hợp và báo giá chi tiết",
  "Khảo sát, thi công và bàn giao kèm bảo hành 3 năm",
] as const;

export function CtaBand({
  title,
  service = "sơn giả đá",
}: {
  title?: string;
  full?: boolean;
  service?: string;
}) {
  return (
    <section className="bg-background">
      <div className="container-site section-space">
        <div className="grid border border-border lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <p className="eyebrow text-bronze-deep">LIÊN HỆ TƯ VẤN</p>
            <h2 className="mt-4">
              {title || "Gửi ảnh công trình – Nhận tư vấn & báo giá chi tiết"}
            </h2>
            <p className="mt-5 max-w-md text-foreground/75">
              Chỉ cần chụp ảnh bề mặt cần thi công + ghi kích thước, gửi qua Zalo. Đội ngũ sẽ tư
              vấn hệ sơn phù hợp và gửi báo giá chi tiết cho bạn.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SITE.zaloHref}
                target="_blank"
                rel="noreferrer"
                data-cta="cta_band_zalo"
                className="inline-block bg-primary px-8 py-3 font-semibold text-primary-foreground hover:bg-bronze-deep"
              >
                Nhắn Zalo {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.phoneHref}
                data-cta="cta_band_call"
                className="inline-block border border-foreground/25 px-8 py-3 font-semibold text-foreground hover:bg-secondary"
              >
                Gọi {SITE.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 text-sm text-foreground/60">{SITE.hoursNote}</p>
            <ZaloTemplate service={service} />
          </div>
          <div className="flex flex-col justify-center bg-primary p-8 text-primary-foreground lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/70">
              Quy trình báo giá
            </p>
            <ol className="mt-6 space-y-5">
              {STEPS.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="font-display text-2xl font-semibold text-primary-foreground/60">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-primary-foreground/90">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
