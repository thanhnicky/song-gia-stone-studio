import { createFileRoute } from "@tanstack/react-router";

import { SubServicePage, subPageHead } from "@/components/site/SubServicePage";

export const Route = createFileRoute("/son-gia-da-cam-thach")({
  staticData: { sitemap: true },
  head: () => subPageHead("/son-gia-da-cam-thach"),
  component: CamThach,
});

function CamThach() {
  return <SubServicePage path="/son-gia-da-cam-thach" />;
}
