import { pageHead } from "@/lib/site-seo";
import { createFileRoute } from "@tanstack/react-router";
import { BlogsRouteContent } from "@/components/garlic-site";
import { sitePhotos } from "@/lib/garlic-content";
export const Route = createFileRoute("/blogs")({
  head: () =>
    pageHead(
      "Garlic & Supply Journal | Red Root Garlic",
      "Practical notes on red garlic, commercial sourcing, processing and packaging.",
      "/blogs",
      { image: sitePhotos.wholesalePhoto },
    ),
  component: BlogsRouteContent,
});
