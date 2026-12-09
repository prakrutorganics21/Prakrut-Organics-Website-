import { pageHead } from "@/lib/site-seo";
import { createFileRoute } from "@tanstack/react-router";
import { HomeRouteContent } from "@/components/garlic-site";
import { sitePhotos } from "@/lib/garlic-content";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Red Root Garlic | Global Garlic Supply",
      "Premium red garlic sourcing, specialised processing and commercial supply for business buyers.",
      "/",
      { image: sitePhotos.bulbPhoto },
    ),
  component: HomeRouteContent,
});
