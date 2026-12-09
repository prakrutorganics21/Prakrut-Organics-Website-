import { pageHead } from "@/lib/site-seo";
import { createFileRoute } from "@tanstack/react-router";
import { EditorialRouteContent } from "@/components/garlic-site";
import { editorialPages, sitePhotos } from "@/lib/garlic-content";
export const Route = createFileRoute("/industries")({
  head: () =>
    pageHead(
      "Industries We Serve | Red Root Garlic",
      "Commercial garlic supply conversations for supermarkets, retailers, wholesalers and distributors.",
      "/industries",
      { image: sitePhotos.retailPhoto },
    ),
  component: IndustriesPage,
});
function IndustriesPage() {
  return <EditorialRouteContent page={editorialPages.industries} />;
}
