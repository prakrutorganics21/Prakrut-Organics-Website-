import { pageHead } from "@/lib/site-seo";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductRouteContent } from "@/components/garlic-site";
import { productCatalog } from "@/lib/garlic-content";
export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = productCatalog.find((item) => item.slug === params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData, params }) =>
    pageHead(
      loaderData ? `${loaderData.title} | Red Root Garlic` : "Page not found | Red Root Garlic",
      loaderData?.description ?? "Explore Red Root Garlic.",
      `/products/${encodeURIComponent(params.slug)}`,
      loaderData
        ? {
            image: loaderData.image,
            schema: {
              "@type": "Product",
              name: loaderData.title,
              description: loaderData.description,
            },
          }
        : { missing: true },
    ),
  component: ProductPage,
});
function ProductPage() {
  const product = Route.useLoaderData();
  return <ProductRouteContent product={product} />;
}
