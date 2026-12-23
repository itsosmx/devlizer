import { getTranslations } from "next-intl/server";
import { hayloop } from "@/lib/games";
import { getLocalizedUrl } from "@/lib/seo";
import { serviceLandings, servicePath } from "@/lib/services";
import { site } from "@/lib/site";
import type { FaqItem } from "@/lib/structured-data";
import { getBlogPosts, getProjects } from "@/services/data";

interface TitledItem {
  title: string;
  description: string;
}

const locale = "en";
const url = (path: string) => getLocalizedUrl(path, locale);
const link = (name: string, href: string, note?: string) => `- [${name}](${href})${note ? `: ${note}` : ""}`;
const questions = (items: FaqItem[]) => items.map((item) => `### ${item.question}\n\n${item.answer}`);

const intro = [
  `# ${site.name}`,
  `> ${site.description}`,
  [
    `- Website: ${site.url} (Arabic), ${url("/")} (English)`,
    `- Location: Beni Suef, Egypt. Works remotely with clients worldwide.`,
    `- Email: ${site.email}`,
    `- Phone and WhatsApp: ${site.phone}`,
  ].join("\n"),
];

async function getContent() {
  const [home, service, studio, projects, posts] = await Promise.all([
    getTranslations({ locale, namespace: "HomePage" }),
    getTranslations({ locale, namespace: "ServiceLanding" }),
    getTranslations({ locale, namespace: "StudioPage" }),
    getProjects(),
    getBlogPosts(),
  ]);

  return {
    home,
    service,
    products: [
      ...projects.map((project) => link(project.name, project.demoUrl || url("/portfolio"), project.excerpt)),
      link(hayloop.name, url("/studio"), `${studio("hero.tagline")}. Coming soon to Steam Early Access.`),
    ].join("\n"),
    posts: posts.map((post) => ({ ...post, href: url(`/blog/${post.page?.slug || "general"}/${post.slug}`) })),
  };
}

/** Short index of the site, following https://llmstxt.org */
export async function buildLlmsTxt() {
  const { home, service, products, posts } = await getContent();

  return [
    ...intro,
    "## Services",
    [
      ...serviceLandings.map((item) =>
        link(service(`${item.key}.name`), url(servicePath(item)), service(`${item.key}.meta.description`)),
      ),
      ...(["custom", "saas", "automation"] as const).map((key) =>
        link(home(`services.items.${key}.title`), url("/services"), home(`services.items.${key}.description`)),
      ),
    ].join("\n"),
    "## Products",
    products,
    "## Company",
    [
      link("About", url("/about")),
      link("Portfolio", url("/portfolio")),
      link("Contact", url("/contact")),
    ].join("\n"),
    "## Blog",
    posts.map((post) => link(post.title, post.href, post.excerpt)).join("\n"),
    "## Optional",
    link("Full content", `${site.url}/llms-full.txt`, "Service details, FAQs and every blog post in one file"),
  ].join("\n\n");
}

/** Everything an assistant needs to answer questions about the company, in one file. */
export async function buildLlmsFullTxt() {
  const { home, service, products, posts } = await getContent();

  return [
    ...intro,
    "## Common questions",
    ...questions(home.raw("faq.items") as FaqItem[]),
    ...serviceLandings.flatMap((item) => [
      `## ${service(`${item.key}.name`)}`,
      `Source: ${url(servicePath(item))}`,
      service(`${item.key}.hero.description`),
      (service.raw(`${item.key}.includes.items`) as TitledItem[])
        .map((entry) => `- ${entry.title}: ${entry.description}`)
        .join("\n"),
      ...questions(service.raw(`${item.key}.faq`) as FaqItem[]),
    ]),
    "## Products",
    products,
    ...posts.flatMap((post) => [`# ${post.title}`, `Source: ${post.href}`, post.content]),
  ].join("\n\n");
}
