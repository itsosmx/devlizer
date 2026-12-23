import { getTranslations } from "next-intl/server";
import type { Game } from "@/lib/games";
import { getLocalizedUrl } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";
import type { BlogPost, Project } from "@/services/data";

type JsonLd = Record<string, unknown>;

export interface FaqItem {
  question: string;
  answer: string;
}

// Every page refers to the same company and website through these ids.
const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
const organizationRef = { "@id": organizationId };

const graph = (...nodes: JsonLd[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Company and website. Rendered once, by the root layout. */
export function siteStructuredData() {
  return graph(
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      alternateName: site.alternateNames,
      url: site.url,
      description: site.description,
      logo: { "@type": "ImageObject", url: absoluteUrl(site.logo.path), width: site.logo.width, height: site.logo.height },
      email: site.email,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.address.locality,
        addressCountry: site.address.country,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        telephone: site.phone,
        availableLanguage: ["Arabic", "English"],
      },
      knowsAbout: [
        "Website development",
        "Mobile app development",
        "SaaS development",
        "Business automation",
        "AI integration",
        "Next.js",
        "React Native",
      ],
      sameAs: Object.values(site.social),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: site.url,
      inLanguage: ["ar", "en"],
      publisher: organizationRef,
    },
  );
}

interface PageInfo {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description?: string;
  path: string;
  locale: string;
  /** Pages between the homepage and this one. */
  parents?: { name: string; path: string }[];
  /** `@id` of the thing the page is about. */
  mainEntityId?: string;
}

/** The page and its breadcrumb trail, plus any nodes describing its content. */
export async function pageStructuredData(page: PageInfo, ...content: JsonLd[]) {
  const url = getLocalizedUrl(page.path, page.locale);
  const nav = await getTranslations({ locale: page.locale, namespace: "Navigation" });
  const trail = [{ name: nav("home"), path: "/" }, ...(page.parents ?? []), { name: page.name, path: page.path }];
  const isHome = page.path === "/";

  return graph(
    {
      "@type": page.type ?? "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.name,
      description: page.description,
      inLanguage: page.locale,
      isPartOf: { "@id": websiteId },
      about: organizationRef,
      ...(page.mainEntityId && { mainEntity: { "@id": page.mainEntityId } }),
      ...(!isHome && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    },
    ...(isHome
      ? []
      : [
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: trail.map((entry, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: entry.name,
              item: getLocalizedUrl(entry.path, page.locale),
            })),
          },
        ]),
    ...content,
  );
}

export const companyId = organizationId;

export function faqNode(items: FaqItem[], locale: string): JsonLd {
  return {
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function serviceNode(service: { name: string; description: string; path?: string; locale: string }): JsonLd {
  return {
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.description,
    provider: organizationRef,
    ...(service.path && { url: getLocalizedUrl(service.path, service.locale) }),
  };
}

export function itemListNode(items: JsonLd[]): JsonLd {
  return {
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, item })),
  };
}

export function projectNode(project: Project): JsonLd {
  const isAndroidApp = project.demoUrl?.includes("play.google.com");

  return {
    "@type": isAndroidApp ? "MobileApplication" : "SoftwareApplication",
    name: project.name,
    description: project.excerpt,
    url: project.demoUrl,
    image: project.thumbnail?.url,
    ...(isAndroidApp && { operatingSystem: "Android" }),
    creator: organizationRef,
  };
}

/** Hygraph resets `publishedAt` on every publish, so the later of the two dates is the last change. */
export function getPostModifiedDate(post: BlogPost) {
  return post.updatedAt && post.updatedAt > post.publishedAt ? post.updatedAt : post.publishedAt;
}

export function articleNode(post: BlogPost, path: string): JsonLd {
  const url = getLocalizedUrl(path, "en");

  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "en",
    datePublished: post.publishedAt,
    dateModified: getPostModifiedDate(post),
    articleSection: post.page?.title,
    image: post.thumbnail?.url,
    author: organizationRef,
    publisher: organizationRef,
  };
}

export function gameNode(game: Game, description: string): JsonLd {
  return {
    "@type": "VideoGame",
    name: game.name,
    description,
    url: game.steamUrl,
    image: game.headerImage,
    screenshot: game.screenshots,
    genre: game.genres.filter((genre) => genre !== "Early Access"),
    gamePlatform: game.platforms,
    operatingSystem: game.platforms.join(", "),
    applicationCategory: "Game",
    creator: organizationRef,
    publisher: organizationRef,
  };
}
