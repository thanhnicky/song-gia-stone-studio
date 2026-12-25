import { createFileRoute } from "@tanstack/react-router";

import { SubServicePage, subPageHead } from "@/components/site/SubServicePage";

export const Route = createFileRoute("/son-gia-da-hoa-cuong")({
  staticData: { sitemap: true },
  head: () => subPageHead("/son-gia-da-hoa-cuong"),
  component: HoaCuong,
});

function HoaCuong() {
  return <SubServicePage path="/son-gia-da-hoa-cuong" />;
}
