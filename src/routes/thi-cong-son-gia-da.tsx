import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ArrowLink,
  FaqList,
  Frame,
  PageHero,
  PriceTable,
  ProcessTimeline,
  QuoteButtons,
} from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { Button } from "@/components/ui/button";
import { MONEY_FAQS } from "@/lib/content/faqs";
import { PROJECTS } from "@/lib/content/projects";
import { STONE_SAMPLES } from "@/lib/content/services";
import { IMG } from "@/lib/images";
import { breadcrumbLd, faqLd, localBusinessLd, pageHead, serviceLd } from "@/lib/seo";
import { SILO_LINKS, SITE } from "@/lib/site";

const PATH = "/thi-cong-son-gia-da";
const CRUMBS = [{ name: "Thi công sơn giả đá", path: PATH }];
const DESCRIPTION =
  "Nhà thầu thi công sơn giả đá chuyên nghiệp tại TP.HCM với 5 năm kinh nghiệm, 150+ công trình đã bàn giao. Thi công sơn giả đá cho biệt thự, nhà phố, quán cafe với giá 400.000 đến 600.000 đ/m². Duyệt mẫu thật tại công trình, bảo hành 3 năm.";

export const Route = createFileRoute("/thi-cong-son-gia-da")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: PATH,
      title: "Nhà thầu thi công sơn giả đá TP.HCM - Đơn vị thi công sơn đá chuyên nghiệp",
      description: DESCRIPTION,
      image: IMG.bietThu.src,
      jsonLd: [
        localBusinessLd(),
        serviceLd("Nhà thầu thi công sơn giả đá TP.HCM", DESCRIPTION, PATH),
        faqLd(MONEY_FAQS),
        breadcrumbLd(CRUMBS),
      ],
    }),
  component: MoneyPage,
});

const COMPARE = [
  ["Chi phí", "400.000 đến 600.000 đ/m²", "Thường cao hơn, thêm công cắt ghép"],
  ["Trọng lượng", "Vài kg mỗi m²", "Khoảng 50 đến 60 kg/m² với đá dày 2 cm"],
  ["Độ bền", "Tốt khi nền khô, bảo hành 3 năm", "Rất cao, chịu va đập tốt"],
  ["Thời gian thi công", "Nhanh, không chờ cắt đá", "Lâu hơn do đặt và gia công đá"],
  ["Bảo trì", "Rửa nước, dặm tại chỗ", "Chống thấm mạch, thay viên khó khớp màu"],
] as const;

function H2Block({
  id,
  title,
  answer,
  children,
}: {
  id: string;
  title: string;
  answer: string;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className="border-b">
      <div className="container-site section-space">
        <div className="max-w-3xl">
          <h2>{title}</h2>
          <p className="mt-6 text-lg">{answer}</p>
        </div>
        {children ? <div className="mt-12">{children}</div> : null}
      </div>
    </section>
  );
}

function MoneyPage() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Sơn giả đá · TP.HCM"
        title={"Thi công sơn giả\u00a0đá tại TP.HCM, bền đẹp, thay đá tự nhiên"}
        answer="Sơn giả đá là lớp sơn nhiều tầng tạo bề mặt như đá thật trên tường, cột, cổng. songiada.com thi công tại TP.HCM và tỉnh lân cận cho biệt thự, nhà phố, quán cafe, giá từ 400.000 đến 600.000 đ/m², bảo hành 3 năm sau nghiệm thu."
        img={IMG.bietThu}
      >
        <QuoteButtons />
      </PageHero>

      <nav aria-label="Nội dung trang" className="border-b bg-secondary">
        <ul className="container-site flex gap-7 overflow-x-auto py-4 text-sm whitespace-nowrap">
          {[
            ["la-gi", "Là gì"],
            ["so-sanh", "So với đá ốp"],
            ["loai", "Các loại"],
            ["bao-gia", "Báo giá"],
            ["quy-trinh", "Quy trình"],
            ["ung-dung", "Ứng dụng"],
            ["cong-trinh", "Công trình"],
            ["hoi-dap", "Hỏi đáp"],
          ].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="hover:underline decoration-bronze underline-offset-[3px]">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <H2Block
        id="la-gi"
        title="Sơn giả đá là gì?"
        answer="Sơn giả đá là hệ hoàn thiện gồm lớp lót kháng kiềm, sơn nền, lớp tạo đá bằng hạt đá trong nhựa acrylic hoặc vân vẽ tay, và lớp phủ bảo vệ. Nhìn gần thấy hạt, thấy vân như đá, nhưng lớp hoàn thiện chỉ dày vài milimet."
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <figure className="lg:col-span-8">
            <div className="aspect-3/2 overflow-hidden rounded-none">
              <img
                src={IMG.soSanh.src}
                alt={IMG.soSanh.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted-foreground">
              Trái: đá ốp thật. Phải: sơn giả đá cùng tông.
            </figcaption>
          </figure>
          <div className="space-y-4 self-end text-muted-foreground lg:col-span-4">
            <p>
              Lớp lót giữ kiềm trong vữa không ăn ra ngoài. Lớp nền cùng tông hạt để khe hở không lộ
              trắng. Lớp đá tạo chất, lớp phủ chống bám bẩn và tia UV.
            </p>
            <p>
              Băng dán được đặt trước khi phun để tạo chỉ joint, nhờ đó tường liền khối vẫn có nhịp
              chia ô như đá ốp.
            </p>
          </div>
        </div>
      </H2Block>

      <H2Block
        id="so-sanh"
        title="Ưu điểm so với ốp đá tự nhiên"
        answer="So với ốp đá, sơn giả đá nhẹ hơn nhiều lần, ít mối nối để thấm, không lo viên đá rơi từ tầng cao và chi phí dễ kiểm soát. Đá thật vẫn hơn ở độ chịu va đập, nên chân tường, bậc thang nên cân nhắc dùng đá."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-base">
            <thead>
              <tr className="border-b border-foreground/40">
                <th scope="col" className="py-3 pr-4 font-medium text-muted-foreground">
                  Tiêu chí
                </th>
                <th scope="col" className="py-3 pr-4 font-sans font-semibold text-lg font-medium">
                  Sơn giả đá
                </th>
                <th scope="col" className="py-3 font-sans font-semibold text-lg font-medium">
                  Ốp đá tự nhiên
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([k, a, b]) => (
                <tr key={k} className="border-b">
                  <th scope="row" className="py-4 pr-4 font-medium">
                    {k}
                  </th>
                  <td className="py-4 pr-4">{a}</td>
                  <td className="py-4 text-muted-foreground">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ArrowLink to="/son-gia-da-va-op-da-tu-nhien" className="mt-8">
          Đọc so sánh chi tiết
        </ArrowLink>
      </H2Block>

      <H2Block
        id="loai"
        title="Các loại sơn giả đá"
        answer="Ba nhóm chính là sơn giả đá hạt, hoa cương (Granite) và cẩm thạch (Marble). Đá hạt và hoa cương hợp mặt tiền, cột và tường rào. Cẩm thạch hợp sảnh, quầy lễ tân và vách điểm nhấn trong nhà."
      >
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          {STONE_SAMPLES.map((s, i) => (
            <li
              key={s.name}
              className={
                [
                  "lg:col-span-4",
                  "lg:col-span-2 lg:mt-20",
                  "lg:col-span-3",
                  "lg:col-span-3 lg:mt-12",
                ][i]
              }
            >
              <Link to={s.to} className="group block">
                <Frame
                  img={s.img}
                  className={i === 0 ? "aspect-4/5" : "aspect-4/5 lg:aspect-4/5"}
                />
                <h3 className="mt-4 text-xl">{s.name}</h3>
                <p className="mt-1.5 text-base text-muted-foreground">{s.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </H2Block>

      <H2Block
        id="bao-gia"
        title="Báo giá thi công sơn giả đá"
        answer="Đơn giá thi công tại songiada.com là 400.000 đến 600.000 đ/m². Giá nằm ở đâu trong khoảng này tùy loại đá, hiện trạng tường, chiều cao giàn giáo, mật độ chỉ joint và diện tích. Báo giá chính thức lập sau khi khảo sát."
      >
        <PriceTable />
        <Button asChild size="lg" className="mt-8">
          <Link to="/bao-gia">Tính chi phí theo m²</Link>
        </Button>
      </H2Block>

      <H2Block
        id="quy-trinh"
        title="Quy trình thi công 5 bước"
        answer="Công trình đi qua khảo sát, tư vấn và duyệt mẫu, báo giá, thi công, nghiệm thu và bảo hành. Mẫu đã duyệt được giữ lại làm chuẩn màu, cỡ hạt, độ bóng, nên lúc nghiệm thu hai bên có cái để đối chiếu."
      >
        <ProcessTimeline />
      </H2Block>

      <H2Block
        id="ung-dung"
        title="Ứng dụng theo công trình"
        answer="Biệt thự dùng cho tường bao, mặt tiền, cổng và sảnh. Nhà phố dùng cho mặt tiền hẹp cần chất đá mà không nặng. Quán cafe, showroom dùng cho mảng nền, quầy và tường trưng bày, thi công được theo ca."
      >
        <ul className="border-t">
          {SILO_LINKS.map((l) => (
            <li key={l.to} className="border-b">
              <Link
                to={l.to}
                className="flex items-center justify-between gap-4 py-5 font-sans font-semibold text-2xl hover:text-bronze-deep"
              >
                {l.label}
                <span className="font-sans text-sm text-muted-foreground">Xem chi tiết</span>
              </Link>
            </li>
          ))}
        </ul>
      </H2Block>

      <H2Block
        id="cong-trinh"
        title="Ứng dụng sơn giả đá theo công trình"
        answer="songiada.com đã bàn giao hơn 150 công trình với hơn 10.000 m² bề mặt trong 5 năm làm nghề, từ biệt thự, nhà phố tới quán cafe và showroom. Các hình bên dưới giúp chọn kiểu hoàn thiện theo từng dạng công trình."
      >
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.slice(0, 6).map((p, i) => (
            <li key={p.slug} className={i % 3 === 1 ? "lg:mt-12" : undefined}>
              <Link to="/cong-trinh/$slug" params={{ slug: p.slug }} className="group block">
                <Frame img={p.image} className="aspect-3/2" />
                <p className="mt-3 font-sans font-semibold text-lg">{p.name}</p>
                <p className="text-sm text-muted-foreground">{p.place}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">Các phương án hoàn thiện sơn giả đá.</p>
      </H2Block>

      <section id="hoi-dap" className="border-b">
        <div className="container-site section-space grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          <h2>Câu hỏi thường gặp</h2>
          <FaqList faqs={MONEY_FAQS} />
        </div>
      </section>

      <section className="container-site section-space grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2>Liên hệ và khu vực thi công</h2>
          <address className="mt-6 space-y-2 not-italic">
            <p>{SITE.name}</p>
            <p>{SITE.addressNote}</p>
            <p>
              Điện thoại, Zalo:{" "}
              <a href={SITE.phoneHref} data-cta="inline_phone" className="underline">
                {SITE.phoneDisplay}
              </a>
            </p>
            <p>Nhận công trình tại {SITE.area}</p>
            <p>{SITE.hoursNote}</p>
          </address>
        </div>
        <iframe
          title="Bản đồ TP. Hồ Chí Minh"
          src={SITE.mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-none border lg:col-span-7"
        />
      </section>

      <CtaBand full />
    </>
  );
}
