import { createFileRoute } from "@tanstack/react-router";

import { SubServicePage, subPageHead } from "@/components/site/SubServicePage";

export const Route = createFileRoute("/son-gia-da-va-op-da-tu-nhien")({
  staticData: { sitemap: true },
  head: () => subPageHead("/son-gia-da-va-op-da-tu-nhien"),
  component: SoVoiDaThat,
});

function SoVoiDaThat() {
  return <SubServicePage path="/son-gia-da-va-op-da-tu-nhien" />;
}
