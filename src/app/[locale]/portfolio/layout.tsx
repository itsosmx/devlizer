import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { StructuredData } from "@/components/seo/AnalyticsScripts";
import { generateTranslatedMetadata } from "@/lib/metadata";
import { itemListNode, pageStructuredData, projectNode } from "@/lib/structured-data";
import { getProjects } from "@/services/data";

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  return generateTranslatedMetadata("PortfolioPage", "/portfolio", locale);
}

export default async function PortfolioLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  const [t, nav] = await Promise.all([
    getTranslations({ locale, namespace: "PortfolioPage" }),
    getTranslations({ locale, namespace: "Navigation" }),
  ]);
  const projects = await getProjects();

  const data = await pageStructuredData(
    { type: "CollectionPage", name: nav("portfolio"), description: t("meta.description"), path: "/portfolio", locale },
    itemListNode(projects.map(projectNode)),
  );

  return (
    <>
      <StructuredData data={data} />
      {children}
    </>
  );
}
