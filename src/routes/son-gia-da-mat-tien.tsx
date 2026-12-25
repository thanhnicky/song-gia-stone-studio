import { createFileRoute } from "@tanstack/react-router";

import { SubServicePage, subPageHead } from "@/components/site/SubServicePage";

export const Route = createFileRoute("/son-gia-da-mat-tien")({
  staticData: { sitemap: true },
  head: () => subPageHead("/son-gia-da-mat-tien"),
  component: MatTien,
});

function MatTien() {
  return <SubServicePage path="/son-gia-da-mat-tien" />;
}
