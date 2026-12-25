import { createFileRoute } from "@tanstack/react-router";

import { SubServicePage, subPageHead } from "@/components/site/SubServicePage";

export const Route = createFileRoute("/son-gia-da-hat")({
  staticData: { sitemap: true },
  head: () => subPageHead("/son-gia-da-hat"),
  component: DaHat,
});

function DaHat() {
  return <SubServicePage path="/son-gia-da-hat" />;
}
