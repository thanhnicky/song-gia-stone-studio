import { createFileRoute } from "@tanstack/react-router";

import { SubServicePage, subPageHead } from "@/components/site/SubServicePage";

export const Route = createFileRoute("/son-cot-gia-da")({
  staticData: { sitemap: true },
  head: () => subPageHead("/son-cot-gia-da"),
  component: SonCot,
});

function SonCot() {
  return <SubServicePage path="/son-cot-gia-da" />;
}
