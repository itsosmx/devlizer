import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getLanguageAlternates, getLocalizedUrl } from "@/lib/seo";
import { serviceLandings, servicePath } from "@/lib/services";
import { getPostModifiedDate } from "@/lib/structured-data";
import { getBlogPages, getBlogPosts, getLegalPages } from "@/services/data";

// Pick up new posts without a redeploy
export const revalidate = 3600;

const translatedPaths = [
  "/",
  "/services",
  ...serviceLandings.map(servicePath),
  "/portfolio",
  "/studio",
  "/about",
  "/contact",
  "/blog",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [blogPages, posts, legalPages] = await Promise.all([getBlogPages(), getBlogPosts(), getLegalPages()]);

  // One entry per language, each listing its alternates. No lastModified: a made-up date is worse than none.
  const translated = translatedPaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: getLocalizedUrl(path, locale),
      alternates: { languages: getLanguageAlternates(path) },
    })),
  );

  const englishOnly = [
    ...blogPages.map((page) => ({ path: `/blog/${page.slug}`, lastModified: undefined })),
    ...posts.map((post) => ({
      path: `/blog/${post.page?.slug || "general"}/${post.slug}`,
      lastModified: getPostModifiedDate(post),
    })),
    ...legalPages.map((page) => ({ path: `/legal/${page.slug}`, lastModified: page.updatedAt })),
    { path: "/privacy", lastModified: undefined },
    { path: "/terms", lastModified: undefined },
  ].map(({ path, lastModified }) => ({ url: getLocalizedUrl(path, "en"), lastModified }));

  return [...translated, ...englishOnly];
}
