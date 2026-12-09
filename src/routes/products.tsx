import { pageHead } from "@/lib/site-seo";
import { createFileRoute } from "@tanstack/react-router";
import { ProductsRouteContent } from "@/components/garlic-site";
import { sitePhotos } from "@/lib/garlic-content";
export const Route = createFileRoute("/products")({
  head: () =>
    pageHead(
      "Our Products | Red Root Garlic",
      "Explore red garlic bulbs, machine-separated cloves and commercial packaging options for B2B buyers.",
      "/products",
      { image: sitePhotos.packagingPhoto },
    ),
  component: ProductsRouteContent,
});
