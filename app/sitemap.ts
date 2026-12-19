import type { MetadataRoute } from "next";
import { pageUrl } from "./seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["home", "projects", "about", "experience", "contact"] as const;
  return pages.map((page) => ({ url: pageUrl(page) }));
}
