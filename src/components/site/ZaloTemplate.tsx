import { useState } from "react";

export function zaloMessage(service: string) {
  return `Chào shop, tôi muốn báo giá sơn giả đá ${service} ạ.
- Vị trí: [mặt tiền / cột / nội thất / ...]
- Diện tích: khoảng [X] m²
- Tường: [mới tô / cũ, khô / có thấm]
- Khu vực: [quận/huyện, TP.HCM]

Tôi gửi ảnh hiện trạng đính kèm ạ. Cảm ơn shop!`;
}

export function ZaloTemplate({ service }: { service: string }) {
  const [copied, setCopied] = useState(false);
  const text = zaloMessage(service);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard không khả dụng (http/trình duyệt cũ) — user tự bôi đen copy
    }
  };

  return (
    <div className="mt-6 max-w-md border border-border bg-background p-4 text-left">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Mẫu tin nhắn gợi ý
        </p>
        <button
          type="button"
          onClick={copy}
          className="shrink-0 text-sm font-semibold text-bronze-deep underline underline-offset-4 hover:text-foreground"
        >
          {copied ? "Đã sao chép" : "Sao chép"}
        </button>
      </div>
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-foreground/80">{text}</p>
    </div>
  );
}
