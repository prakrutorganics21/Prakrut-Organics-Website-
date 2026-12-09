import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { productCatalog } from "@/lib/garlic-content";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches every requested content page and sample detail page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = [
      "/about", "/products", "/products/red-garlic-bulbs", "/sourcing", "/processing",
      "/quality", "/industries", "/gallery", "/blogs", "/blogs/red-garlic-characteristics", "/contact",
    ];
    for (const path of paths) {
      expect(router.matchRoutes(path).at(-1)?.routeId, path).not.toBe(rootRouteId);
    }
  });

  it("does not assign prices to B2B product listings", () => {
    for (const product of productCatalog) {
      expect(product).not.toHaveProperty("price");
    }
  });
});
