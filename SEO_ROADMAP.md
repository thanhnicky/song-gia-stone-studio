# SEO GEO AEO AIO ROADMAP - songiada.com

## MỤC TIÊU
TOP 1 Google cho các từ khóa:
- "nhà thầu thi công sơn giả đá TP.HCM"
- "đơn vị thi công sơn đá TP.HCM"
- "thầu thi công sơn đá TP.HCM"
- "thi công sơn giả đá nhà phố TP.HCM"
- "thi công sơn giả đá biệt thự TP.HCM"

---

## I. ĐÃ HOÀN THÀNH ✅

### 1. On-page Optimization
- ✅ Title trang chủ: "Nhà thầu thi công sơn giả đá TP.HCM | Đơn vị thi công sơn đá chuyên nghiệp"
- ✅ H1 trang chủ: "Nhà thầu thi công sơn giả đá TP.HCM - Đơn vị thi công sơn đá chuyên nghiệp"
- ✅ Title trang thi công: "Nhà thầu thi công sơn giả đá TP.HCM - Đơn vị thi công sơn đá chuyên nghiệp"
- ✅ Meta description chứa từ khóa mục tiêu

### 2. Schema Markup Enhancement
- ✅ LocalBusiness với areaServed chi tiết (Quận 12, Hóc Môn, Gò Vấp, Tân Bình, Bình Tân, Phú Nhuận, Tân Phú)
- ✅ Thêm openingHoursSpecification
- ✅ Tạo HowTo schema function cho quy trình

---

## II. CẦN THỰC HIỆN NGAY ⚡

### 1. DEPLOY CODE UPDATE
```bash
git add .
git commit -m "SEO: Optimize title, H1, schema for target keywords"
git push
```

### 2. Thêm HowTo Schema vào trang quy trình
File: `src/routes/quy-trinh-thi-cong.tsx`
```typescript
import { howToLd } from "@/lib/seo";
import { PROCESS_STEPS } from "@/lib/content/process";

// Thêm vào jsonLd
howToLd("Quy trình thi công sơn giả đá", PROCESS_STEPS)
```

### 3. Tạo trang cho từng quận/khu vực
Ví dụ: `/son-gia-da-quan-12`, `/son-gia-da-hoc-mon`, `/son-gia-da-go-vap`

Mỗi trang cần:
- Title: "Thi công sơn giả đá Quận 12 TP.HCM | songiada.com"
- H1: "Nhà thầu thi công sơn giả đá Quận 12"
- Content: Đặc điểm khu vực, các công trình đã làm tại quận đó
- Schema Geo: areaServed: Quận 12

### 4. Tạo trang So sánh với đối thủ
URL: `/so-sanh-nha-thau-son-gia-da-tphcm`

Nội dung:
- Bảng so sánh giá, bảo hành, kinh nghiệm với 3-5 đối thủ
- Tại sao chọn songiada.com
- Các review thực tế

### 5. Tạo trang Case Studies với ảnh Before/After
URL: `/case-studies`

Nội dung:
- 10-15 công trình thực tế với:
  - Ảnh trước/sau
  - Vị trí (quận, phường)
  - Loại đá
  - Diện tích
  - Thời gian thi công
  - Review khách hàng

---

## III. GIAO TRÌNH CHI TIẾT

### TUẦN 1: On-page & Schema

**Thứ 2-3:**
- [ ] Deploy code đã thay đổi
- [ ] Thêm HowTo schema vào trang quy trình
- [ ] Kiểm tra và validate schema với Google Rich Results Test

**Thứ 4-5:**
- [ ] Tạo 3 trang khu vực: Quận 12, Hóc Môn, Gò Vấp
- [ ] Optimize H2, H3 trong các trang service hiện tại
- [ ] Thêm internal link giữa các trang khu vực

**Thứ 6-7:**
- [ ] Kiểm tra và fix broken links
- [ ] Optimize images alt text
- [ ] Submit sitemap mới lên Google Search Console

### TUẦN 2: Content E-E-A-T

**Thứ 2-3:**
- [ ] Tạo trang "So sánh nhà thầu sơn giả đá TP.HCM"
- [ ] Tạo 3 bài blog:
  - "Top 5 nhà thầu sơn giả đá uy tín TP.HCM"
  - "Kinh nghiệm chọn nhà thầu sơn giả đá cho biệt thự"
  - "Bảng giá sơn giả đá TP.HCM 2024"

**Thứ 4-5:**
- [ ] Tạo trang Case Studies với 10 công trình thực tế
- [ ] Thêm testimonials với ảnh khách hàng (nếu có)
- [ ] Tạo video hướng dẫn quy trình (1-2 phút)

**Thứ 6-7:**
- [ ] Tạo trang FAQ tổng hợp
- [ ] Tạo trang "Về chúng tôi" chi tiết hơn
- [ ] Thêm certificate/hợp đồng mẫu (ẩn thông tin nhạy cảm)

### TUẦN 3: Technical SEO

**Thứ 2-3:**
- [ ] Kiểm tra Core Web Vitals
- [ ] Optimize loading speed (lazy load, compression)
- [ ] Setup CDN cho images

**Thứ 4-5:**
- [ ] Setup Google Analytics 4
- [ ] Setup conversion tracking (form submit, phone click)
- [ ] Setup Google Tag Manager

**Thứ 6-7:**
- [ ] Kiểm tra mobile usability
- [ ] Fix any SEO errors in Search Console
- [ ] Create XML sitemap manually nếu cần

### TUẦN 4: Off-page & Local SEO

**Thứ 2-3:**
- [ ] Đăng ký Google Business Profile (nếu chưa)
- [ ] Verify address
- [ ] Add photos, services, hours

**Thứ 4-5:**
- [ ] Nhận reviews từ khách hàng cũ (mục tiêu 20 reviews)
- [ ] Đăng bài trên các group Facebook xây dựng/nhà ở
- [ ] Post trên các forum: vatgia.com, 5giay.vn

**Thứ 6-7:**
- [ ] Submit directory: VNPAGES, TrangVang, TrangVangVietnam
- [ ] Tạo profile trên các nền tảng liên quan
- [ ] Guest post trên các blog xây dựng

---

## IV. CONTENT STRATEGY CHO AIO (AI-Optimized)

### Nguyên tắc:
1. **E-E-A-T**: Experience, Expertise, Authoritativeness, Trustworthiness
2. **Structure**: H1 → H2 → H3 → H4 rõ ràng
3. **Answer First**: Trả lời câu hỏi ngay đầu paragraph
4. **Schema**: FAQ, HowTo, Article, Review
5. **Data**: Số liệu cụ thể, hình ảnh thực tế

### Content cần tạo:

#### 1. "Nhà thầu thi công sơn giả đá TP.HCM - Top 10 uy tín 2024"
- H1: Nhà thầu thi công sơn giả đá TP.HCM - Top 10 uy tín 2024
- Intro: Trả lời ngay - songiada.com với 5 năm kinh nghiệm, 150+ công trình
- Bảng so sánh 10 đơn vị (không bias quá rõ)
- Criteria đánh giá: kinh nghiệm, bảo hành, giá, reviews
- Conclusion: Tại sao chọn songiada.com

#### 2. "Bảng giá thi công sơn giả đá TP.HCM chi tiết 2024"
- H1: Bảng giá thi công sơn giả đá TP.HCM chi tiết 2024
- Bảng giá theo loại đá, vị trí, diện tích
- Bảng giá so sánh với ốp đá thật
- Các yếu tố ảnh hưởng giá
- Báo giá sample cho các loại công trình

#### 3. "Kinh nghiệm chọn nhà thầu sơn giả đá cho biệt thự"
- H1: Kinh nghiệm chọn nhà thầu sơn giả đá cho biệt thự
- 10 criteria quan trọng
- Common mistakes cần tránh
- Checklist trước khi ký hợp đồng
- Case study: biệt thự x/y

#### 4. "Quy trình thi công sơn giả đá chuẩn kỹ thuật"
- H1: Quy trình thi công sơn giả đá chuẩn kỹ thuật
- 5 bước chi tiết với HowTo schema
- Video minh họa từng bước
- Tips cho từng bước
- Common problems và cách fix

#### 5. "So sánh sơn giả đá vs ốp đá tự nhiên - Khi nào dùng gì"
- H1: So sánh sơn giả đá vs ốp đá tự nhiên - Khi nào dùng gì
- Bảng so sánh chi tiết
- Vị trí nên dùng sơn giả đá
- Vị trí nên dùng đá thật
- Kết hợp 2 loại đá

---

## V. LOCAL SEO CHECKLIST

### Google Business Profile
- [ ] Claim và verify
- [ ] Category: Nhà thầu xây dựng / Sơn giả đá
- [ ] NAP consistency
- [ ] Hours chính xác
- [ ] Photos: 50+ (logo, công trình, team, equipment)
- [ ] Services: Đầy đủ 6 dịch vụ
- [ ] Posts: 2-3 posts/tuần
- [ ] Reviews: Mục tiêu 50+ (4.8+ stars)
- [ ] Q&A: 10+ câu hỏi
- [ ] Products: Các loại đá mẫu

### Local Citations
- [ ] VNPAGES
- [ ] TrangVang
- [ ] TrangVangVietnam
- [ ] Foody (nếu có liên quan)
- [ ] various local directories

### On-page Local Signals
- [ ] Address trên footer
- [ ] Phone number click-to-call
- [ ] Google Maps embed
- [ ] Link to Google Business Profile
- [ ] Local schema markup

---

## VI. METRICS & TRACKING

### KPIs:
- **Organic Traffic**: +50% trong 3 tháng
- **Keyword Rankings**: Top 5 cho 5 từ khóa mục tiêu trong 6 tháng
- **Local Pack**: Top 3 cho "sơn giả đá TP.HCM"
- **Conversion Rate**: Form submit rate 3-5%
- **Reviews**: 50+ reviews với 4.8+ stars

### Tools:
- Google Search Console
- Google Analytics 4
- Google Business Profile Insights
- Ahrefs/Semrush (nếu có budget)
- Rank tracking tool

---

## VII. QUICK WINS (LÀM NGAY)

1. **Deploy code hiện tại** (5 phút)
2. **Thêm link trong footer đến các trang khu vực** (10 phút)
3. **Optimize alt text của 10 images quan trọng** (15 phút)
4. **Tạo 1 bài blog "Nhà thầu sơn giả đá TP.HCM uy tín"** (1 giờ)
5. **Verify Google Business Profile** (15 phút)
6. **Add 5 reviews ngay lập tức** (30 phút)
7. **Submit sitemap lên GSC** (5 phút)

---

## VIII. CONTENT CALENDAR

### Tuần 1:
- 2 bài blog
- 1 case study
- 1 Google Business Post

### Tuần 2:
- 2 bài blog
- 1 video
- 1 social post

### Tuần 3:
- 2 bài blog
- 1 so sánh bài
- 1 review collection

### Tuần 4:
- 2 bài blog
- 1 FAQ update
- 1 month summary post

---

## IX. COMPETITOR ANALYSIS

### Đối thủ cần phân tích:
1. Tìm 5 đối thủ trên Google cho từ khóa mục tiêu
2. Phân tích:
   - Content structure
   - Schema markup
   - Backlink profile
   - Reviews
   - Local SEO presence
3. Tìm gaps để vượt qua

---

## X. PRIORITY MATRIX

| Task | Impact | Effort | Priority |
|------|--------|--------|----------|
| Deploy code update | High | Low | P0 |
| Google Business Profile | High | Medium | P0 |
| Add HowTo schema | Medium | Low | P1 |
| Create district pages | High | High | P1 |
| Case studies with photos | High | Medium | P1 |
| Competitor analysis | Medium | Medium | P2 |
| Video content | High | High | P2 |
| Guest posting | Medium | High | P3 |

---

## XI. NEXT STEPS NGAY BÂY GIỜ

1. ✅ Code changes đã xong - READY TO DEPLOY
2. ⏳ User review và approve
3. ⏳ Deploy to production
4. ⏳ Test with Google Rich Results Test
5. ⏳ Submit to Google Search Console
6. ⏳ Start creating district pages
7. ⏳ Setup Google Business Profile

---

## XII. CONTACT & SUPPORT

Nếu cần support thêm:
- Technical SEO: Schema validation, speed optimization
- Content: Writing, editing, E-E-A-T optimization
- Local SEO: Google Business Profile management
- Analytics: Setup, tracking, reporting

---

*Lưu ý: Đây là roadmap linh hoạt, có thể điều chỉnh theo kết quả thực tế và feedback.*
