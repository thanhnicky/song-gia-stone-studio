import { createFileRoute } from "@tanstack/react-router";

import { SubServicePage, subPageHead } from "@/components/site/SubServicePage";

export const Route = createFileRoute("/son-gia-da-biet-thu")({
  staticData: { sitemap: true },
  head: () => subPageHead("/son-gia-da-biet-thu"),
  component: BietThu,
});

function BietThu() {
  return <SubServicePage path="/son-gia-da-biet-thu" />;
}
