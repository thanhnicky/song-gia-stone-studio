import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { IMG } from "@/lib/images";

describe("Ảnh gốc dùng được khi triển khai ngoài Lovable", () => {
  it("mọi ảnh trong thư viện đều có file thật, không còn đường dẫn nội bộ", () => {
    for (const image of Object.values(IMG)) {
      expect(image.src).toMatch(/^\/images\//);
      expect(existsSync(resolve("public", image.src.slice(1)))).toBe(true);
    }
  });

  it("giữ đúng dung lượng và dấu hiệu định dạng của toàn bộ ảnh gốc", () => {
    const pointers = readdirSync("src/assets").filter((name) => name.endsWith(".asset.json"));
    expect(pointers.length).toBe(19);
    for (const name of pointers) {
      const asset = JSON.parse(readFileSync(resolve("src/assets", name), "utf8")) as {
        original_filename: string;
        size: number;
        content_type: string;
      };
      const bytes = readFileSync(resolve("public/images", asset.original_filename));
      expect(bytes.byteLength).toBe(asset.size);
      if (asset.content_type === "image/webp") {
        expect(bytes.subarray(0, 4).toString()).toBe("RIFF");
        expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
      } else {
        expect(bytes.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
      }
    }
  });

  it("logo sáng và tối đều tồn tại và không bị thay bằng cùng một ảnh", () => {
    const hash = (name: string) =>
      createHash("sha256")
        .update(readFileSync(resolve("public/images", name)))
        .digest("hex");
    expect(hash("songiada-logo-ngang-mau.png")).not.toBe(hash("songiada-logo-ngang-nen-toi.png"));
    const header = readFileSync("src/components/site/Header.tsx", "utf8");
    expect(header).toContain('"/images/songiada-logo-ngang-mau.png"');
    expect(header).toContain('"/images/songiada-logo-ngang-nen-toi.png"');
    expect(header).not.toContain(".asset.json");
  });
});
