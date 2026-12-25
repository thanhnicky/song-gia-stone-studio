import { notifyOwner } from "@lovable.dev/email-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";

import { normalizePhone, type QuoteInput } from "./quote.schema";

export async function saveQuote(data: QuoteInput): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const phone = normalizePhone(data.phone);
  const { error } = await supabaseAdmin.from("quote_requests").insert({
    id,
    name: data.name,
    phone,
    project_type: data.projectType,
    stone_type: data.stoneType || null,
    area_m2: data.area ?? null,
    message: data.message || null,
    source_page: data.sourcePage ?? null,
  });
  if (error) {
    console.error("quote insert failed", error.message);
    return { ok: false };
  }
  // Bot điền ô ẩn: vẫn lưu, không gửi email.
  if (data.website) return { ok: true };

  const lines = [
    `Họ tên: ${data.name}`,
    `Điện thoại: ${phone}`,
    `Loại công trình: ${data.projectType}`,
    data.stoneType ? `Loại đá: ${data.stoneType}` : null,
    data.area ? `Diện tích ước tính: ${data.area} m²` : null,
    data.message ? `Nội dung: ${data.message}` : null,
    data.sourcePage ? `Gửi từ trang: ${data.sourcePage}` : null,
  ].filter(Boolean);

  const apiKey = process.env["LOVABLE_API_KEY"];
  if (apiKey) {
    const result = await notifyOwner(
      { subject: "Yêu cầu báo giá mới từ songiada.com", text: lines.join("\n") },
      { apiKey, idempotencyKey: `quote-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
  }
  return { ok: true };
}
