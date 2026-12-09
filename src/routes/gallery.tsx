import { pageHead } from "@/lib/site-seo";
import { createFileRoute } from "@tanstack/react-router";
import { GalleryRouteContent } from "@/components/garlic-site";
import { sitePhotos } from "@/lib/garlic-content";
export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "Garlic Gallery | Red Root Garlic",
      "Explore imagery from garlic sourcing, produce, processing and commercial distribution.",
      "/gallery",
      { image: sitePhotos.clovesPhoto },
    ),
  component: GalleryRouteContent,
});
