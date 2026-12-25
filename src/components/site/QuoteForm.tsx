import { useLocation } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { STONE_TYPES } from "@/lib/pricing";
import { submitQuote } from "@/lib/quote.functions";
import { PROJECT_KINDS, quoteSchema } from "@/lib/quote.schema";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<string, string>>;

export function QuoteForm({ full = false, dark = false }: { full?: boolean; dark?: boolean }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const send = useServerFn(submitQuote);
  const mutation = useMutation({ mutationFn: send });
  const [projectType, setProjectType] = useState("");
  const [stoneType, setStoneType] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const field = cn(
    "h-12 rounded-[2px] px-4 text-base md:text-base",
    dark &&
      "border-ink-foreground/25 placeholder:text-ink-foreground/60 data-[placeholder]:text-ink-foreground/60",
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const area = Number(text("area").replace(",", "."));
    const parsed = quoteSchema.safeParse({
      name: text("name"),
      phone: text("phone"),
      projectType,
      ...(stoneType ? { stoneType } : {}),
      ...(area > 0 ? { area } : {}),
      ...(text("message") ? { message: text("message") } : {}),
      sourcePage: pathname,
      website: text("website"),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  if (mutation.data?.ok) {
    return (
      <div role="status" className="rounded-[2px] border border-bronze/50 p-8">
        <p className="font-sans font-semibold text-2xl">Đã nhận yêu cầu của bạn.</p>
        <p className="mt-3">
          Chúng tôi sẽ gọi lại theo số bạn để lại. Cần gấp, nhắn Zalo {SITE.phoneDisplay} kèm ảnh
          mảng tường.
        </p>
      </div>
    );
  }

  const error = (key: string) =>
    errors[key] ? (
      <p id={`err-${key}`} className="mt-1 text-sm text-bronze-light">
        <span className={cn(!dark && "text-destructive")}>{errors[key]}</span>
      </p>
    ) : null;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("quote-surface grid gap-4 sm:grid-cols-2", dark && "border-ink-foreground/20")}
    >
      <div>
        <Label htmlFor="q-name">Họ tên</Label>
        <Input
          id="q-name"
          name="name"
          autoComplete="name"
          maxLength={80}
          className={cn("mt-2", field)}
          aria-invalid={Boolean(errors["name"])}
        />
        {error("name")}
      </div>
      <div>
        <Label htmlFor="q-phone">Số điện thoại</Label>
        <Input
          id="q-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={20}
          className={cn("mt-2", field)}
          aria-invalid={Boolean(errors["phone"])}
        />
        {error("phone")}
      </div>
      <div className={cn(!full && "sm:col-span-2")}>
        <Label htmlFor="q-type">Loại công trình</Label>
        <Select value={projectType} onValueChange={setProjectType}>
          <SelectTrigger id="q-type" className={cn("mt-2 data-[size=default]:h-12", field)}>
            <SelectValue placeholder="Chọn loại công trình" />
          </SelectTrigger>
          <SelectContent>
            {PROJECT_KINDS.map((k) => (
              <SelectItem key={k} value={k}>
                {k}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {error("projectType")}
      </div>
      {full ? (
        <>
          <div>
            <Label htmlFor="q-stone">Loại đá (nếu đã chọn)</Label>
            <Select value={stoneType} onValueChange={setStoneType}>
              <SelectTrigger id="q-stone" className={cn("mt-2", field)}>
                <SelectValue placeholder="Chưa chọn" />
              </SelectTrigger>
              <SelectContent>
                {STONE_TYPES.map((k) => (
                  <SelectItem key={k} value={k}>
                    {k}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="q-area">Diện tích ước tính (m²)</Label>
            <Input id="q-area" name="area" inputMode="decimal" className={cn("mt-2", field)} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="q-message">Hiện trạng tường, yêu cầu thêm</Label>
            <Textarea
              id="q-message"
              name="message"
              rows={4}
              maxLength={1000}
              className={cn(field, "mt-2 h-auto py-3")}
            />
            {error("message")}
          </div>
        </>
      ) : null}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px"
      />
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={mutation.isPending} className="w-full sm:w-auto">
          {mutation.isPending ? "Đang gửi..." : "Gửi yêu cầu báo giá"}
        </Button>
        {mutation.isError || mutation.data?.ok === false ? (
          <p role="alert" className="mt-3 text-sm">
            Chưa gửi được. Bạn thử lại hoặc gọi {SITE.phoneDisplay}.
          </p>
        ) : null}
      </div>
    </form>
  );
}
