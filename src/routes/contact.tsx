import { packagingOptions } from "@/lib/packaging-options";
import { createFileRoute } from "@tanstack/react-router";
import { ContactRouteContent } from "@/components/garlic-site";
import { industries, productCatalog, sitePhotos } from "@/lib/garlic-content";
import { pageHead } from "@/lib/site-seo";

export const Route = createFileRoute("/contact")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { product?: string; industry?: string; quantityKg?: number; packaging?: string } => {
    const product = productCatalog.find(({ slug }) => slug === search["product"]);
    const industry = industries.find(({ name }) => name === search["industry"]);
    const rawQuantity = search["quantityKg"];
    const quantityKg =
      typeof rawQuantity === "number" ||
      (typeof rawQuantity === "string" && /^\d+$/.test(rawQuantity))
        ? Number(rawQuantity)
        : 0;
    const packaging = Object.values(packagingOptions).find(
      (value) => value === search["packaging"],
    );
    return {
      ...(Number.isSafeInteger(quantityKg) && quantityKg > 0 ? { quantityKg } : {}),
      ...(packaging ? { packaging } : {}),
      ...(product ? { product: product.slug } : {}),
      ...(industry ? { industry: industry.name } : {}),
    };
  },
  head: () =>
    pageHead(
      "Contact Red Root Garlic | Bulk Inquiries",
      "Share your product, quantity and packaging needs with the Red Root Garlic team.",
      "/contact",
      { image: sitePhotos.inquiryPhoto },
    ),
  component: ContactRouteContent,
});
