import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import FaqList from "@/components/blocks/faq-list";
import { StructuredData } from "@/components/seo/AnalyticsScripts";
import { generateTranslatedMetadata } from "@/lib/metadata";
import { faqNode, pageStructuredData, type FaqItem } from "@/lib/structured-data";
import TrackedLink from "@/components/blocks/tracked-link";
import AnswerPreview from "@/components/services/answer-preview";
import type { AnswerFlowContent } from "@/components/services/answer-flow";
import type { ServiceProject } from "@/components/services/project-figure";
import ServiceCard from "@/components/services/service-card";
import ServiceSteps from "@/components/services/service-steps";
import { getServicePath } from "@/lib/services";
import {
  Globe,
  Wrench,
  Smartphone,
  Cloud,
  Workflow,
  Bot,
  Zap,
  Shield,
  Layers,
  Target,
  ArrowRight,
  Quote,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Code2,
} from "lucide-react";
import { getProjects } from "@/services/data";
import { hayloop } from "@/lib/games";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/blocks/animated-section";

/* ------------------------------------------------------------------ */
/*  Hero Background (rendered server-side)                              */
/* ------------------------------------------------------------------ */

function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Abstract grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--primary) 1px, transparent 1px), linear-gradient(to bottom, var(--primary) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Fades out before the section edge, so no seam shows where it is clipped */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_closest-side,var(--primary),transparent)] opacity-[0.09]" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared pieces                                                       */
/* ------------------------------------------------------------------ */

const primaryButton =
  "inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/85 transition-colors duration-300";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl border border-muted-foreground/30 text-foreground hover:border-primary/50 hover:text-primary transition-colors duration-300";
const headingClass = "text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight rtl:leading-snug text-balance";

interface CmsProject extends ServiceProject {
  slug: string;
  thumbnail?: { url: string } | null;
  localizations?: { name?: string; excerpt?: string }[];
}

interface SectionHeadingProps {
  title: string;
  highlight: string;
  description: string;
}

function SectionHeading({ title, highlight, description }: SectionHeadingProps) {
  return (
    <AnimatedSection className="mx-auto mb-12 max-w-2xl space-y-4 text-center sm:mb-16">
      <h2 className={headingClass}>
        {title} <span className="text-primary">{highlight}</span>
      </h2>
      <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>
    </AnimatedSection>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page                                                           */
/* ------------------------------------------------------------------ */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return generateTranslatedMetadata("HomePage", "/", locale);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HomePage" });
  const serviceT = await getTranslations({ locale, namespace: "ServiceLanding" });
  const projects = ((await getProjects()) as CmsProject[]).slice(0, 3).map((project) => {
    const translation = locale === "ar" ? project.localizations?.[0] : undefined;
    return {
      ...project,
      name: translation?.name || project.name,
      excerpt: translation?.excerpt || project.excerpt,
    };
  });

  const services = [
    { key: "website", icon: Globe, href: getServicePath("web") },
    { key: "custom", icon: Wrench },
    { key: "mobile", icon: Smartphone, href: getServicePath("mobile") },
    { key: "saas", icon: Cloud },
    { key: "automation", icon: Workflow },
    { key: "ai", icon: Bot, href: getServicePath("ai") },
  ];

  const valueProps = [
    { key: "speed", icon: Zap },
    { key: "quality", icon: Shield },
    { key: "ownership", icon: Layers },
    { key: "focus", icon: Target },
  ];

  const processSteps = ["0", "1", "2", "3"].map((key) => ({
    title: t(`process.steps.${key}.title`),
    description: t(`process.steps.${key}.description`),
  }));

  const heroStats = ["Products", "Satisfaction", "Response"].map((key) => ({
    value: t(`hero.stat${key}`),
    label: t(`hero.stat${key}Label`),
  }));

  const testimonialKeys = ["0", "1", "2"];

  const faq: FaqItem[] = t.raw("faq.items");
  const structuredData = await pageStructuredData(
    { name: t("meta.title"), description: t("meta.description"), path: "/", locale },
    faqNode(faq, locale),
  );

  const studioVideo = hayloop.features.find((f) => f.key === "livestock")!.video;

  return (
    // Pulled up under the sticky header so the hero fills exactly one screen
    <main className="-mt-16 sm:-mt-20 min-h-screen bg-background text-foreground overflow-x-hidden">
      <StructuredData data={structuredData} />

      {/* ============================================================= */}
      {/* 1. HERO                                                        */}
      {/* ============================================================= */}
      <section className="relative min-h-svh flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        <HeroBackground />

        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
          <AnimatedSection>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] rtl:leading-[1.3] text-balance">
              {t("hero.title")}{" "}
              <span className="text-primary">{t("hero.titleHighlight")}</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
              {t("hero.description")}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="mx-auto flex max-w-xs flex-col justify-center gap-3 pt-2 sm:max-w-none sm:flex-row sm:gap-4">
              <TrackedLink
                href="/contact"
                eventName="cta_click"
                eventParams={{ cta_name: "start_your_project", cta_location: "home_hero", destination: "/contact" }}
                className={primaryButton}
              >
                {t("hero.ctaPrimary")}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </TrackedLink>
              <TrackedLink
                href="/portfolio"
                eventName="cta_click"
                eventParams={{ cta_name: "view_our_work", cta_location: "home_hero", destination: "/portfolio" }}
                className={secondaryButton}
              >
                {t("hero.ctaSecondary")}
              </TrackedLink>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.5}>
            <dl className="mx-auto grid max-w-2xl grid-cols-3 divide-x divide-foreground/10 pt-6 sm:pt-10">
              {heroStats.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end gap-1 px-2 sm:px-6">
                  <dt className="text-xs text-muted-foreground sm:text-sm">{label}</dt>
                  <dd dir="auto" className="text-2xl font-bold text-primary sm:text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
          </AnimatedSection>
        </div>

        {/* Scroll indicator */}
        <AnimatedSection delay={1} className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block">
          <div className="motion-safe:animate-bounce">
            <ChevronDown className="size-6 text-muted-foreground/40" />
          </div>
        </AnimatedSection>
      </section>

      {/* ============================================================= */}
      {/* 2. SERVICES                                                    */}
      {/* ============================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title={t("services.title")}
            highlight={t("services.titleHighlight")}
            description={t("services.description")}
          />

          <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ key, icon, href }) => (
              <StaggerItem key={key}>
                <ServiceCard
                  icon={icon}
                  title={t(`services.items.${key}.title`)}
                  description={t(`services.items.${key}.description`)}
                  href={href}
                  location="home_services"
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 3. WHY DEVLIZER                                                */}
      {/* ============================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title={t("whyUs.title")}
            highlight={t("whyUs.titleHighlight")}
            description={t("whyUs.subtitle")}
          />

          <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueProps.map(({ key, icon: Icon }) => (
              <StaggerItem key={key}>
                <div className="h-full text-center p-6 rounded-2xl bg-card border border-border">
                  <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <Icon className="size-7 text-primary" strokeWidth={1.5} />
                  </div>
                  <div dir="auto" className="text-2xl xl:text-3xl rtl:text-2xl font-bold text-primary mb-1">
                    {t(`whyUs.items.${key}.stat`)}
                  </div>
                  <div className="text-sm font-semibold text-foreground mb-2">
                    {t(`whyUs.items.${key}.label`)}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(`whyUs.items.${key}.description`)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 4. PROCESS                                                     */}
      {/* ============================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title={t("process.title")}
            highlight={t("process.titleHighlight")}
            description={t("process.description")}
          />

          <AnimatedSection>
            <ServiceSteps items={processSteps} />
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 5. FEATURED WORK                                               */}
      {/* ============================================================= */}
      {projects.length > 0 && (
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-surface">
          <div className="max-w-7xl mx-auto">
            <SectionHeading
            title={t("projects.title")}
            highlight={t("projects.titleHighlight")}
            description={t("projects.description")}
          />

            <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <StaggerItem key={project.slug}>
                  <TrackedLink
                    href={project.demoUrl || "/portfolio"}
                    isExternal={!!project.demoUrl}
                    target={project.demoUrl ? "_blank" : undefined}
                    rel={project.demoUrl ? "noopener noreferrer" : undefined}
                    eventName="project_view"
                    eventParams={{ project_name: project.name, project_url: project.demoUrl || "" }}
                    className="group flex h-full flex-col rounded-2xl bg-card border border-border hover:border-primary/30 overflow-hidden transition-[border-color,translate] duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                      {project.thumbnail?.url ? (
                        <Image
                          src={project.thumbnail.url}
                          alt={project.name}
                          fill
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-muted">
                          <Code2 className="size-8 text-muted-foreground/30" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                        {project.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {project.excerpt}
                      </p>
                      {project.demoUrl && (
                        <div className="mt-auto pt-4 flex items-center gap-1.5 text-sm font-medium text-primary">
                          {serviceT("visit", { name: project.name })}
                          <ExternalLink className="size-3.5" />
                        </div>
                      )}
                    </div>
                  </TrackedLink>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* ============================================================= */}
      {/* 6. DEVLIZER STUDIO                                             */}
      {/* ============================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image src={hayloop.backgroundImage} alt="" fill sizes="100vw" className="object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection className="lg:order-2">
              <div className="space-y-6">
                <h2 className={headingClass}>
                  {t("studio.title")}{" "}
                  <span className="text-primary">{t("studio.titleHighlight")}</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {t("studio.description")}
                </p>

                <div className="p-5 rounded-2xl bg-card border border-border space-y-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold text-foreground">{hayloop.name}</h3>
                    <span className="text-xs font-medium text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full">
                      {t("studio.comingSoon")}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-foreground/80">{t("studio.gameTagline")}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t("studio.gameDescription")}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <TrackedLink
                    href="/studio"
                    eventName="cta_click"
                    eventParams={{ cta_name: "explore_hayloop", cta_location: "home_studio", destination: "/studio" }}
                    className={primaryButton}
                  >
                    {t("studio.ctaExplore")}
                    <ArrowRight className="size-4 rtl:rotate-180" />
                  </TrackedLink>
                  <TrackedLink
                    href={hayloop.steamUrl}
                    isExternal
                    eventName="cta_click"
                    eventParams={{ cta_name: "wishlist_steam", cta_location: "home_studio", destination: hayloop.steamUrl }}
                    className={secondaryButton}
                  >
                    {t("studio.ctaWishlist")}
                    <ExternalLink className="size-4" />
                  </TrackedLink>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="lg:order-1">
              <div className="rounded-2xl overflow-hidden border border-border bg-card">
                <video
                  className="w-full h-auto block"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={studioVideo.poster}
                  width={studioVideo.width}
                  height={studioVideo.height}
                  aria-label={hayloop.name}
                >
                  <source src={studioVideo.webm} type="video/webm" />
                  <source src={studioVideo.mp4} type="video/mp4" />
                </video>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 7. AI INTEGRATION HIGHLIGHT                                    */}
      {/* ============================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection>
              <div className="space-y-6">
                <h2 className={headingClass}>
                  {t("aiHighlight.title")}{" "}
                  <span className="text-primary">{t("aiHighlight.titleHighlight")}</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {t("aiHighlight.description")}
                </p>
                <ul className="space-y-3">
                  {[0, 1, 2].map((i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <Sparkles className="size-4 text-primary mt-1 shrink-0" />
                      {t(`aiHighlight.features.${i}`)}
                    </li>
                  ))}
                </ul>
                <TrackedLink
                  href={getServicePath("ai")}
                  eventName="cta_click"
                  eventParams={{ cta_name: "get_ai_solutions", cta_location: "home_ai_highlight", destination: getServicePath("ai") }}
                  className={primaryButton}
                >
                  {t("aiHighlight.cta")}
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </TrackedLink>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <AnswerPreview {...(serviceT.raw("ai.detail") as AnswerFlowContent)} />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 8. TESTIMONIALS                                                */}
      {/* ============================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title={t("testimonials.title")}
            highlight={t("testimonials.titleHighlight")}
            description={t("testimonials.description")}
          />

          <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialKeys.map((key) => (
              <StaggerItem key={key}>
                <div className="flex h-full flex-col p-6 sm:p-8 rounded-2xl bg-card border border-border">
                  <Quote aria-hidden className="size-8 text-primary/40 mb-4 rtl:-scale-x-100" />
                  <p className="text-foreground leading-relaxed mb-6">
                    {t(`testimonials.items.${key}.quote`)}
                  </p>
                  <div className="mt-auto flex items-center gap-3">
                    <div className="size-10 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {t(`testimonials.items.${key}.author`).charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        {t(`testimonials.items.${key}.author`)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {t(`testimonials.items.${key}.role`)}
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 9. FAQ                                                         */}
      {/* ============================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <SectionHeading title={t("faq.title")} highlight={t("faq.titleHighlight")} description={t("faq.description")} />
          <FaqList items={faq} />
        </div>
      </section>

      {/* ============================================================= */}
      {/* 10. FINAL CTA                                                  */}
      {/* ============================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_closest-side,var(--primary),transparent)] opacity-[0.07]" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight leading-tight rtl:leading-snug text-balance">
              {t("finalCta.title")}{" "}
              <span className="text-primary">{t("finalCta.titleHighlight")}</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto">
              {t("finalCta.description")}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <TrackedLink
                href="/contact"
                eventName="cta_click"
                eventParams={{ cta_name: "lets_build", cta_location: "home_final_cta", destination: "/contact" }}
                className={primaryButton}
              >
                {t("finalCta.button")}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </TrackedLink>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <p className="text-sm text-muted-foreground">
              {t("finalCta.emailText")}{" "}
              <TrackedLink
                href={`mailto:${t("finalCta.email")}`}
                isExternal
                eventName="email_click"
                eventParams={{ email_address: t("finalCta.email") }}
                className="text-primary hover:underline"
              >
                {t("finalCta.email")}
              </TrackedLink>
            </p>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
