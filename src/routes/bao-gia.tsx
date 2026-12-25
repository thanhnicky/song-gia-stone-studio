import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { FaqList, PageHero, PriceTable, QuoteButtons } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PRICE_FAQS } from "@/lib/content/faqs";
import { estimateCost, formatVND, PRICE_RANGE_LABEL } from "@/lib/pricing";
import { breadcrumbLd, faqLd, localBusinessLd, pageHead } from "@/lib/seo";

const CRUMBS = [{ name: "Báo giá", path: "/bao-gia" }];

export const Route = createFileRoute("/bao-gia")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/bao-gia",
      title: "Báo giá sơn giả đá theo m², công cụ tính chi phí | songiada.com",
      description:
        "Báo giá sơn giả đá 400.000 đến 600.000 đ/m². Nhập chiều dài, chiều cao mảng tường để ước tính chi phí ngay.",
      jsonLd: [localBusinessLd(), faqLd(PRICE_FAQS), breadcrumbLd(CRUMBS)],
    }),
  component: PricingPage,
});

const FACTORS = [
  ["Bề mặt", "Tường mới phẳng tốn ít công nhất. Tường cũ bong, nứt, thấm cần xử lý trước."],
  ["Độ cao", "Từ tầng hai trở lên cần giàn giáo, lưới che, người đứng dưới cảnh giới."],
  ["Chi tiết, phụ kiện", "Chỉ joint dày, phào, cột tròn, ốp bo góc làm tăng công."],
  ["Mùa thi công", "Mùa mưa phải chờ tường khô và che chắn, lịch kéo dài hơn."],
];

function Calculator() {
  const [length, setLength] = useState("");
  const [height, setHeight] = useState("");
  const parse = (v: string) => Number(v.trim().replace(",", "."));
  const result = estimateCost(parse(length), parse(height));

  return (
    <div className="grid gap-8 rounded-[2px] bg-secondary p-6 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
      <div>
        <h2>Tính nhanh theo m²</h2>
        <div className="mt-8 grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="calc-length">Chiều dài (m)</Label>
            <Input
              id="calc-length"
              inputMode="decimal"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              placeholder="Ví dụ 8"
              className="mt-2 h-12 rounded-[2px] bg-background"
            />
          </div>
          <div>
            <Label htmlFor="calc-height">Chiều cao (m)</Label>
            <Input
              id="calc-height"
              inputMode="decimal"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Ví dụ 3,5"
              className="mt-2 h-12 rounded-[2px] bg-background"
            />
          </div>
        </div>
      </div>
      <div aria-live="polite" className="self-end border-t border-bronze pt-6">
        {result ? (
          <>
            <p className="text-sm text-muted-foreground">
              Diện tích {new Intl.NumberFormat("vi-VN").format(result.area)} m²
            </p>
            <p className="mt-2 font-sans font-semibold text-3xl lg:text-4xl">
              {formatVND(result.min)} đến {formatVND(result.max)}
            </p>
          </>
        ) : (
          <p className="font-sans font-semibold text-2xl text-muted-foreground">
            Nhập hai số đo để xem khoảng chi phí.
          </p>
        )}
        <p className="mt-3 text-sm text-muted-foreground">
          Ước tính theo đơn giá {PRICE_RANGE_LABEL}. Giá chính xác chốt sau khi khảo sát.
        </p>
      </div>
    </div>
  );
}

function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Báo giá"
        title="Báo giá sơn giả đá theo m²"
        answer="Đơn giá thi công sơn giả đá tại songiada.com từ 400.000 đến 600.000 đ/m². Lấy chiều dài nhân chiều cao mảng tường, trừ cửa lớn, rồi nhân đơn giá là ra khoảng dự trù trước khi chúng tôi đến khảo sát."
      >
        <QuoteButtons />
      </PageHero>

      <div className="container-site section-space space-y-24">
        <Calculator />

        <section>
          <h2>Bảng giá theo loại sơn</h2>
          <div className="mt-10">
            <PriceTable />
          </div>
          <p className="mt-5 max-w-3xl text-muted-foreground">
            Diện tích càng liền mảng, đơn giá càng dễ nằm ở khoảng thấp. Cổng, cột, mảng nhỏ dưới
            vài chục mét vuông thường ở khoảng cao vì vẫn tốn công che chắn và pha mẫu.
          </p>
        </section>

        <section className="grid gap-10 lg:grid-cols-12">
          <h2 className="lg:col-span-4">Yếu tố ảnh hưởng giá</h2>
          <dl className="lg:col-span-7 lg:col-start-6">
            {FACTORS.map(([name, text]) => (
              <div key={name} className="border-t py-5 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="font-sans font-semibold text-xl">{name}</dt>
                <dd className="mt-1 text-muted-foreground sm:mt-0">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="grid gap-10 lg:grid-cols-12">
          <h2 className="lg:col-span-4">Hỏi về giá</h2>
          <div className="lg:col-span-8">
            <FaqList faqs={PRICE_FAQS} />
          </div>
        </section>
      </div>

      <CtaBand title="Nhận báo giá chính xác" full />
    </>
  );
}
