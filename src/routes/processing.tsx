import { pageHead } from "@/lib/site-seo";
import { createFileRoute } from "@tanstack/react-router";
import { EditorialRouteContent } from "@/components/garlic-site";
import { editorialPages, sitePhotos } from "@/lib/garlic-content";
export const Route = createFileRoute("/processing")({
  head: () =>
    pageHead(
      "Processing & Technology | Red Root Garlic",
      "See how specialised machinery separates whole garlic bulbs into individual cloves for sorting and packaging.",
      "/processing",
      { image: sitePhotos.processingPhoto },
    ),
  component: ProcessingPage,
});
function ProcessingPage() {
  return <EditorialRouteContent page={editorialPages.processing} />;
}
