import { SEO } from "@/lib/category-meta";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SEO.siteUrl}/sitemap.xml`,
  };
}
