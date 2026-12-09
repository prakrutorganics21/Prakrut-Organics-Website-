import { pageHead } from "@/lib/site-seo";
import { createFileRoute } from "@tanstack/react-router";
import { EditorialRouteContent } from "@/components/garlic-site";
import { editorialPages, sitePhotos } from "@/lib/garlic-content";
export const Route = createFileRoute("/quality")({
  head: () =>
    pageHead(
      "Quality Assurance | Red Root Garlic",
      "Learn about the sourcing, inspection, sorting, handling and packaging considerations in garlic supply.",
      "/quality",
      { image: sitePhotos.qualityPhoto },
    ),
  component: QualityPage,
});
function QualityPage() {
  return <EditorialRouteContent page={editorialPages.quality} />;
}
