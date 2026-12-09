import { pageHead } from "@/lib/site-seo";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogRouteContent } from "@/components/garlic-site";
import { blogPosts } from "@/lib/garlic-content";
export const Route = createFileRoute("/blogs/$slug")({
  loader: ({ params }) => {
    const article = blogPosts.find((post) => post.slug === params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData, params }) =>
    pageHead(
      loaderData ? `${loaderData.title} | Red Root Garlic` : "Page not found | Red Root Garlic",
      loaderData?.summary ?? "Explore Red Root Garlic.",
      `/blogs/${encodeURIComponent(params.slug)}`,
      loaderData
        ? {
            image: loaderData.image,
            schema: {
              "@type": "Article",
              headline: loaderData.title,
              description: loaderData.summary,
              author: { "@type": "Organization", name: "Red Root Garlic" },
            },
          }
        : { missing: true },
    ),
  component: BlogPage,
});
function BlogPage() {
  const article = Route.useLoaderData();
  return <BlogRouteContent article={article} />;
}
