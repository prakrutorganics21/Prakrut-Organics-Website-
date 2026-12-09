import { pageHead } from "@/lib/site-seo";
import { createFileRoute } from "@tanstack/react-router";
import { EditorialRouteContent } from "@/components/garlic-site";
import { editorialPages, sitePhotos } from "@/lib/garlic-content";
export const Route = createFileRoute("/sourcing")({
  head: () =>
    pageHead(
      "Sourcing & Imports | Red Root Garlic",
      "Explore how international red garlic sourcing, procurement and import coordination fit into commercial supply.",
      "/sourcing",
      { image: sitePhotos.bulbPhoto },
    ),
  component: SourcingPage,
});
function SourcingPage() {
  return <EditorialRouteContent page={editorialPages.sourcing} />;
}
