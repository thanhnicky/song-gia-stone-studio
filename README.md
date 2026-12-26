# Song Gia Stone Studio

Thiết kế web cho tôi theo yêu cầu đính kèm

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://song-gia-stone-studio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/61d7aace-0135-45ee-8fb2-be4889c80fe3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Triển khai trên Vercel

- `vercel.json` dùng `bun run build`; Nitro tạo `.vercel/output` theo Build Output API, bao gồm trang chạy trên máy chủ và file tĩnh. Không chọn output `dist` hoặc thêm chuyển hướng mọi trang về `index.html`.
- Khi Vercel đặt `VERCEL=1`, cấu hình chọn preset `vercel`. Bản xem thử và xuất bản trên Lovable giữ nguyên đích triển khai của Lovable.
- Ảnh gốc nằm trong `public/images`, được đưa vào bản xuất bản tự động. Các `.asset.json` cũ giữ lại để đối chiếu nguồn; website không còn nhập chúng.
- Sau khi mã mới đồng bộ lên GitHub, triển khai lại commit mới nhất trên Vercel. Không cần tải ảnh riêng hoặc sửa mã thủ công.
- Các dịch vụ phía máy chủ không tự chuyển cấu hình bí mật từ Lovable sang Vercel. Cần kiểm tra riêng khả năng gửi yêu cầu báo giá và email trên Vercel; không đưa khóa riêng vào GitHub hoặc biến bắt đầu bằng `VITE_`.
