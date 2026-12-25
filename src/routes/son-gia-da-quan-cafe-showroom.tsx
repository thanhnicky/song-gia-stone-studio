import { createFileRoute } from "@tanstack/react-router";

import { SubServicePage, subPageHead } from "@/components/site/SubServicePage";

export const Route = createFileRoute("/son-gia-da-quan-cafe-showroom")({
  staticData: { sitemap: true },
  head: () => subPageHead("/son-gia-da-quan-cafe-showroom"),
  component: CafeShowroom,
});

function CafeShowroom() {
  return <SubServicePage path="/son-gia-da-quan-cafe-showroom" />;
}
