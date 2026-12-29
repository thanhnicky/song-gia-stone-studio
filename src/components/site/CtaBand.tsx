import { SITE } from "@/lib/site";

export function CtaBand({ title }: { title?: string }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-site section-space text-center">
        <p className="eyebrow text-bronze-light">GỬI ẢNH, NHẬN BÁO GIÁ</p>
        <h2 className="mt-4">{title || "Nhận báo giá qua Zalo"}</h2>
        <p className="mt-5 max-w-md mx-auto text-ink-foreground/75">
          Gửi ảnh tường và kích thước qua Zalo để nhận báo giá nhanh và chính xác.
        </p>
        <a
          href={SITE.zaloHref}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block bg-primary text-primary-foreground hover:bg-bronze-deep px-8 py-3 rounded-md font-semibold"
        >
          Nhận báo giá qua Zalo
        </a>
        <p className="mt-4 text-sm text-ink-foreground/60">
          Zalo {SITE.phoneDisplay} · {SITE.hoursNote}
        </p>
      </div>
    </section>
  );
}
