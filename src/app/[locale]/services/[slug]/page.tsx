import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Plus } from "lucide-react";
import TrackedLink from "@/components/blocks/tracked-link";
import AnswerFlow, { type AnswerFlowContent } from "@/components/services/answer-flow";
import ProjectFigure, { type ServiceProject } from "@/components/services/project-figure";
import ServiceSteps, { type TitledItem } from "@/components/services/service-steps";
import { StructuredData } from "@/components/seo/AnalyticsScripts";
import { Link } from "@/i18n/navigation";
import { generatePageMetadata, generateServicePageStructuredData } from "@/lib/metadata";
import { serviceLandings, servicePath } from "@/lib/services";
import { getProjects } from "@/services/data";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

interface CmsProject extends ServiceProject {
  slug: string;
  localizations?: { name?: string; excerpt?: string }[];
}

interface FaqItem {
  question: string;
  answer: string;
}

const primaryButton =
  "inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/85 transition-colors duration-300";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl border border-muted-foreground/30 text-foreground hover:border-primary/50 hover:text-primary transition-colors duration-300";

function findService(slug: string) {
  return serviceLandings.find((service) => service.slug === slug);
}

function pickProject(projects: CmsProject[], slug: string | undefined, locale: string): ServiceProject | undefined {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return undefined;

  const translation = locale === "ar" ? project.localizations?.[0] : undefined;
  return {
    name: translation?.name || project.name,
    excerpt: translation?.excerpt || project.excerpt,
    demoUrl: project.demoUrl,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const t = await getTranslations({ locale, namespace: "ServiceLanding" });

  return generatePageMetadata({
    title: t(`${service.key}.meta.title`),
    description: t(`${service.key}.meta.description`),
    keywords: [t(`${service.key}.name`), t(`${service.key}.meta.title`), "Devlizer"],
    image: service.hero.image.src,
    imageSize: { width: service.hero.image.width, height: service.hero.image.height },
    url: servicePath(service),
    locale,
    localized: true,
  });
}

export default async function ServiceLandingPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const [t, nav, projects] = await Promise.all([
    getTranslations({ locale, namespace: "ServiceLanding" }),
    getTranslations({ locale, namespace: "Navigation" }),
    getProjects() as Promise<CmsProject[]>,
  ]);

  const { key } = service;
  const name = t(`${key}.name`);
  const includes: TitledItem[] = t.raw(`${key}.includes.items`);
  const faq: FaqItem[] = t.raw(`${key}.faq`);
  const heroProject = pickProject(projects, service.hero.slug, locale);
  const alsoProject = pickProject(projects, service.also?.slug, locale);
  const related = serviceLandings.filter((item) => item.key !== key);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <StructuredData
        data={generateServicePageStructuredData({
          name,
          description: t(`${key}.meta.description`),
          path: servicePath(service),
          locale,
          homeLabel: nav("home"),
          servicesLabel: nav("services"),
          faq,
        })}
      />

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto">
          <nav aria-label={t("breadcrumb")} className="mb-10 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  {nav("services")}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-foreground">{name}</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16 items-center">
            <div className="space-y-7">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.1] rtl:leading-[1.3] text-balance">
                {t(`${key}.hero.title`)} <span className="text-primary">{t(`${key}.hero.highlight`)}</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-[55ch]">{t(`${key}.hero.description`)}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <TrackedLink
                  href="/contact"
                  eventName="cta_click"
                  eventParams={{ cta_name: "book_a_call", cta_location: `service_${key}_hero`, destination: "/contact" }}
                  className={primaryButton}
                >
                  {t("ctaPrimary")}
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </TrackedLink>
                <TrackedLink
                  href="/portfolio"
                  eventName="cta_click"
                  eventParams={{ cta_name: "see_our_work", cta_location: `service_${key}_hero`, destination: "/portfolio" }}
                  className={secondaryButton}
                >
                  {t("ctaSecondary")}
                </TrackedLink>
              </div>
            </div>

            <ProjectFigure
              image={service.hero.image}
              alt={t(`${key}.hero.alt`)}
              project={heroProject}
              visitLabel={t("visit", { name: heroProject?.name ?? "" })}
              priority
              className="motion-safe:animate-in motion-safe:slide-in-from-bottom-8 duration-700 ease-out"
            />
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight rtl:leading-snug text-balance">{t(`${key}.includes.title`)}</h2>
            <p className="text-lg text-muted-foreground">{t(`${key}.includes.description`)}</p>
          </div>
          <dl className="divide-y divide-foreground/10">
            {includes.map((item) => (
              <div key={item.title} className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[1fr_1.6fr] sm:gap-8">
                <dt className="text-lg font-semibold">{item.title}</dt>
                <dd className="text-muted-foreground leading-relaxed">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Service-specific detail */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-4 mb-12 sm:mb-16 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight rtl:leading-snug text-balance">{t(`${key}.detail.title`)}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{t(`${key}.detail.description`)}</p>
          </div>
          {key === "ai" && <AnswerFlow {...(t.raw("ai.detail") as AnswerFlowContent)} />}
          {key === "mobile" && <ServiceSteps items={t.raw("mobile.detail.items") as TitledItem[]} />}
          {key === "web" && (
            <ul className="grid sm:grid-cols-2 gap-x-16 gap-y-10">
              {(t.raw("web.detail.items") as TitledItem[]).map((item) => (
                <li key={item.title}>
                  <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-[50ch]">{item.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Second project */}
      {key !== "ai" && service.also && (
        <section className="pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight rtl:leading-snug mb-8">{t(`${key}.also.title`)}</h2>
            <ProjectFigure
              image={service.also.image}
              alt={t(`${key}.also.alt`)}
              project={alsoProject}
              visitLabel={t("visit", { name: alsoProject?.name ?? "" })}
            />
          </div>
        </section>
      )}

      {/* FAQ. Native details keeps the answers in the HTML for crawlers. */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight rtl:leading-snug mb-8">{t("faqTitle")}</h2>
          <div className="divide-y divide-foreground/10">
            {faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md text-lg font-semibold hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <Plus className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight rtl:leading-snug text-balance">
            {t(`${key}.cta.title`)} <span className="text-primary">{t(`${key}.cta.highlight`)}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{t(`${key}.cta.description`)}</p>
          <TrackedLink
            href="/contact"
            eventName="cta_click"
            eventParams={{ cta_name: "book_a_call", cta_location: `service_${key}_cta`, destination: "/contact" }}
            className={primaryButton}
          >
            {t("ctaPrimary")}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </TrackedLink>
        </div>
      </section>

      {/* Related services */}
      <section className="pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto border-t border-foreground/10 pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <h2 className="text-2xl font-bold">{t("related")}</h2>
            <Link href="/services" className="text-primary font-semibold hover:underline underline-offset-4">
              {t("allServices")}
            </Link>
          </div>
          <ul className="grid gap-8 md:grid-cols-2">
            {related.map((item) => (
              <li key={item.key}>
                <TrackedLink
                  href={servicePath(item)}
                  eventName="cta_click"
                  eventParams={{ cta_name: "related_service", cta_location: `service_${key}_related`, destination: servicePath(item) }}
                  className="group block"
                >
                  <span className="inline-flex items-center gap-2 text-xl font-semibold group-hover:text-primary transition-colors">
                    {t(`${item.key}.name`)}
                    <ArrowRight className="size-4 text-primary rtl:rotate-180" />
                  </span>
                  <span className="mt-1 block text-muted-foreground">{t(`${item.key}.card`)}</span>
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
