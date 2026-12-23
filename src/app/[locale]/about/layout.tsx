import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { StructuredData } from "@/components/seo/AnalyticsScripts";
import { generateTranslatedMetadata } from "@/lib/metadata";
import { companyId, pageStructuredData } from "@/lib/structured-data";

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  return generateTranslatedMetadata("AboutPage", "/about", locale);
}

export default async function AboutLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  const [t, nav] = await Promise.all([
    getTranslations({ locale, namespace: "AboutPage" }),
    getTranslations({ locale, namespace: "Navigation" }),
  ]);

  const data = await pageStructuredData({
    type: "AboutPage",
    name: nav("about"),
    description: t("meta.description"),
    path: "/about",
    locale,
    mainEntityId: companyId,
  });

  return (
    <>
      <StructuredData data={data} />
      {children}
    </>
  );
}
