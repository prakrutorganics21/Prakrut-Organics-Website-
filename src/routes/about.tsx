import { pageHead } from "@/lib/site-seo";
import { createFileRoute } from "@tanstack/react-router";
import { EditorialRouteContent } from "@/components/garlic-site";
import { editorialPages, sitePhotos } from "@/lib/garlic-content";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Red Root Garlic | Our Story",
      "Meet the garlic sourcing, processing and supply approach behind Red Root Garlic.",
      "/about",
      { image: sitePhotos.farmPhoto },
    ),
  component: AboutPage,
});
function AboutPage() {
  return <EditorialRouteContent page={editorialPages.about} />;
}
