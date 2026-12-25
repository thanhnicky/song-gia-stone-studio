import { ArrowLink, PriceTable } from "./blocks";

const COMPARISON = [
  ["Tải trọng", "Nhẹ, hạn chế tăng tải kết cấu", "Nặng, cần kiểm tra khung hoặc hệ keo, móc neo"],
  [
    "Chi phí hoàn thiện",
    "400.000 đến 600.000 đ/m²",
    "Cao hơn đáng kể khi tính vật tư, vận chuyển và nhân công",
  ],
  ["Tính thẩm mỹ", "Liền mảng, dễ bo cong cột tròn", "Có đường ron nối, khó xử lý chi tiết cong"],
  [
    "Độ bền ngoài trời",
    "Phủ chống UV; không có viên đá ốp để bong rơi",
    "Bền nhưng có rủi ro bong rơi nếu keo hoặc móc neo yếu",
  ],
] as const;

export function StoneEvidence() {
  return (
    <section className="border-b">
      <div className="container-site section-space space-y-20">
        <div>
          <p className="eyebrow">Dự trù trước khi khảo sát</p>
          <h2 className="mt-4 max-w-3xl">Bảng báo giá thi công sơn giả đá tham khảo</h2>
          <div className="mt-10">
            <PriceTable />
          </div>
          <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
            Giá chính thức chốt sau khảo sát nền, diện tích, giàn giáo và chi tiết joint. Sơn cột
            giả đá báo theo mét dài hoặc trọn gói đầu cột.
          </p>
          <ArrowLink to="/bao-gia" className="mt-6">
            Tính ngân sách theo diện tích
          </ArrowLink>
        </div>
        <div>
          <h2 className="max-w-3xl">So sánh sơn giả đá và ốp đá tự nhiên</h2>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-base">
              <caption className="sr-only">So sánh sơn giả đá và ốp đá tự nhiên</caption>
              <thead>
                <tr className="border-b border-foreground/40 text-sm text-muted-foreground">
                  <th scope="col" className="py-3 pr-5 font-medium">
                    Tiêu chí
                  </th>
                  <th scope="col" className="py-3 pr-5 font-medium">
                    Sơn giả đá
                  </th>
                  <th scope="col" className="py-3 font-medium">
                    Ốp đá tự nhiên
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([criterion, paint, stone]) => (
                  <tr key={criterion} className="border-b">
                    <th scope="row" className="py-5 pr-5 font-medium">
                      {criterion}
                    </th>
                    <td className="py-5 pr-5">{paint}</td>
                    <td className="py-5 text-muted-foreground">{stone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
            Sơn giả đá vẫn cần nền chắc, khô và xử lý chống thấm đúng cách. Với sàn, bậc thang hoặc
            vị trí chịu va đập thường xuyên, nên cân nhắc đá tự nhiên.
          </p>
          <ArrowLink to="/son-gia-da-va-op-da-tu-nhien" className="mt-6">
            Xem so sánh chi tiết
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
