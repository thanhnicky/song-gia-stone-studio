import { SITE } from "@/lib/site";

import { QuoteForm } from "./QuoteForm";

export function CtaBand({
  title = "Báo giá trong 24 giờ",
  full = false,
}: {
  title?: string;
  full?: boolean;
}) {
  return (
    <section id="bao-gia-form" className="bg-ink text-ink-foreground">
      <div className="container-site section-space grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <p className="eyebrow text-bronze-light">GỬI ẢNH, NHẬN BÁO GIÁ</p>
          <h2 className="mt-4">{title}</h2>
          <p className="mt-5 max-w-md text-ink-foreground/75">
            Để lại tên, số điện thoại và loại công trình. Gửi kèm ảnh tường và kích thước qua Zalo
            để nhận báo giá nhanh hơn.
          </p>
          <a
            href={SITE.phoneHref}
            className="mt-8 inline-block font-sans font-semibold text-4xl text-bronze-light hover:text-ink-foreground"
          >
            {SITE.phoneDisplay}
          </a>
          <p className="mt-2 text-sm text-ink-foreground/60">{SITE.hoursNote}</p>
        </div>
        <div className="[&_button[type=submit]]:bg-primary [&_button[type=submit]]:text-primary-foreground [&_button[type=submit]]:border [&_button[type=submit]]:border-ink-foreground/30 [&_button[type=submit]]:hover:bg-bronze">
          <QuoteForm dark full={full} />
        </div>
      </div>
    </section>
  );
}
