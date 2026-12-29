import { createFileRoute } from "@tanstack/react-router";

import { PageHero, QuoteButtons } from "@/components/site/blocks";
import { CtaBand } from "@/components/site/CtaBand";
import { IMG } from "@/lib/images";
import { breadcrumbLd, localBusinessLd, pageHead } from "@/lib/seo";
import { STATS } from "@/lib/site";

const CRUMBS = [{ name: "Giới thiệu", path: "/gioi-thieu" }];

export const Route = createFileRoute("/gioi-thieu")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/gioi-thieu",
      title: "Giới thiệu songiada.com, nhà thầu sơn giả đá | songiada.com",
      image: IMG.tho.src,
      description:
        "Từ tay nghề thợ sơn đến nhà thầu chuyên sơn giả đá: 5 năm, hơn 150 công trình, bảo hành 3 năm.",
      jsonLd: [localBusinessLd(), breadcrumbLd(CRUMBS)],
    }),
  component: About,
});

const CRITERIA = [
  ["Có mẫu thật, không chỉ ảnh", "Yêu cầu phun tấm mẫu đúng vật liệu sẽ dùng cho nhà bạn."],
  ["Nói rõ cách xử lý nền", "Đơn vị tốt hỏi về thấm, nứt, tuổi tường trước khi nói giá."],
  [
    "Báo giá tách lớp",
    "Có lót, nền, lớp đá, phủ, giàn giáo. Một con số trọn gói mơ hồ dễ phát sinh.",
  ],
  ["Đội ngũ chuyên môn ổn định", "Đội ngũ làm nghề sơn giả đá chuyên nghiệp, am hiểu kỹ thuật và quy trình."],
  ["Bảo hành bằng văn bản", "Ghi rõ thời hạn, lỗi được bảo hành và thời gian có mặt xử lý."],
];

const COMMITS = [
  "Bảo hành 3 năm cho lỗi bong tróc, phồng rộp do thi công.",
  "Kiểm tra và hướng dẫn vệ sinh khi bàn giao.",
  "Dặm vá bằng vật liệu cùng mã khi có va chạm, báo phí trước nếu ngoài bảo hành.",
];

function About() {
  return (
    <>
      <PageHero
        crumbs={CRUMBS}
        eyebrow="Giới thiệu"
        title="Từ tay thợ sơn đến nhà thầu chuyên sơn đá"
        answer="songiada.com là đội thi công sơn giả đá tại TP.HCM với 5 năm làm nghề, hơn 10.000 m² bề mặt và hơn 150 công trình. Chúng tôi tập trung một việc: làm mặt đá bằng sơn cho đúng kỹ thuật từ lớp nền."
        img={IMG.tho}
      >
        <QuoteButtons />
      </PageHero>

      <section className="container-site section-space grid gap-12 lg:grid-cols-12">
        <h2 className="lg:col-span-4">Câu chuyện nghề</h2>
        <div className="space-y-5 text-lg lg:col-span-7 lg:col-start-6">
          <p>
            Nghề bắt đầu từ cây súng phễu và những mảng tường thử. Làm nhiều mới thấy lớp đá đẹp hay
            xấu phần lớn do khâu người ngoài ít để ý: tường đã khô chưa, lót đủ chưa, joint bóc đúng
            lúc chưa.
          </p>
          <p>
            Từ đó chúng tôi giữ một nếp làm việc đơn giản. Duyệt mẫu trước, làm đúng mẫu, bảo hành
            phần mình làm.
          </p>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container-site section-space grid gap-10 lg:grid-cols-12">
          <h2 className="lg:col-span-4">Có người phụ trách tại công trình</h2>
          <p className="text-lg lg:col-span-7 lg:col-start-6">
            Công trình được khảo sát, phun mẫu và chốt phương án trước khi làm đại trà. Khi nghiệm
            thu, chủ nhà đối chiếu bề mặt với mẫu đã duyệt và nhận hợp đồng bảo hành 3 năm.
          </p>
        </div>
      </section>

      <section className="container-site section-space">
        <h2 className="max-w-xl">Năm tiêu chí chọn đơn vị thi công</h2>
        <ul className="mt-12 grid gap-x-16 lg:grid-cols-2">
          {CRITERIA.map(([name, text], i) => (
            <li key={name} className={i === 0 ? "border-t py-7 lg:col-span-2" : "border-t py-7"}>
              <h3 className={i === 0 ? "text-3xl" : "text-xl"}>{name}</h3>
              <p className="mt-2 max-w-xl text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y">
        <div className="container-site section-space grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2>Cam kết bảo hành và bảo trì</h2>
            <ul className="mt-8 space-y-4">
              {COMMITS.map((c) => (
                <li key={c} className="border-l border-bronze pl-5">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Năng lực thi công sơn giả đá</h2>
            <p className="mt-8">
              Đội thi công tập trung vào sơn giả đá hạt, hoa cương và cẩm thạch cho mặt tiền, cột,
              biệt thự và không gian thương mại.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-6">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="font-sans font-semibold text-3xl">
                    {s.value} {s.unit}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
