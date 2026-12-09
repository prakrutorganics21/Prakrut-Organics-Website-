import {
  brandName,
  blogPosts,
  galleryItems,
  navItems,
  productCatalog,
  seoMetadata,
} from "./garlic-content";

export const sitePaths = [
  ...navItems.map(({ to }) => to),
  ...productCatalog.map(({ slug }) => `/products/${slug}`),
  ...blogPosts.map(({ slug }) => `/blogs/${slug}`),
];

export function siteOrigin(requestOrigin?: string) {
  const configured = import.meta.env["VITE_SITE_URL"];
  return configured
    ? new URL(configured).origin
    : (requestOrigin ?? "https://field-to-clove-garlic.lovable.app");
}

export function pageHead(
  title: string,
  description: string,
  path: string,
  {
    image = galleryItems[0].image,
    schema,
    requestOrigin,
    missing = false,
  }: {
    image?: string;
    schema?: object;
    requestOrigin?: string;
    missing?: boolean;
  } = {},
) {
  const origin = siteOrigin(requestOrigin);
  const url = origin ? new URL(path, origin).href : path;
  const photo = origin ? new URL(image, origin).href : image;
  const previewImage = new URL("/prakrut-logo-preview.jpg", origin).href;
  const parent = path.startsWith("/products/")
    ? navItems[2]
    : path.startsWith("/blogs/")
      ? navItems[8]
      : undefined;
  const label = navItems.find((item) => item.to === path)?.label ?? title.split(" | ")[0];
  const crumbs = [{ name: "Home", item: origin ? `${origin}/` : "/" }];
  if (parent)
    crumbs.push({ name: parent.label, item: origin ? new URL(parent.to, origin).href : parent.to });
  if (path !== "/" && label) crumbs.push({ name: label, item: url });
  const data = [
    { "@type": "Organization", name: brandName, ...(origin ? { url: origin } : {}) },
    ...(path === "/"
      ? []
      : [
          {
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((crumb, index) => ({
              "@type": "ListItem",
              position: index + 1,
              ...crumb,
            })),
          },
        ]),
    ...(schema ? [{ ...schema, image: photo, url }] : []),
  ];
  return {
    meta: [
      ...seoMetadata(title, description),
      { property: "og:image", content: previewImage },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Prakrut Organics logo" },
      { property: "og:url", content: url },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: previewImage },
      { name: "twitter:image:alt", content: "Prakrut Organics logo" },
      ...(missing ? [{ name: "robots", content: "noindex" }] : []),
    ],
    links: missing ? [] : [{ rel: "canonical", href: url }],
    scripts: missing
      ? []
      : [
          {
            type: "application/ld+json",
            children: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(
              /</g,
              "\\u003c",
            ),
          },
        ],
  };
}
