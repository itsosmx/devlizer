import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, ...) are welcome,
// so they share the general rule. A group of their own would replace it, not add to it.
// /_next/ stays open because crawlers need its scripts, styles and images to render pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
