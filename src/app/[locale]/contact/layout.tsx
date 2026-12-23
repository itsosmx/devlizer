import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { StructuredData } from "@/components/seo/AnalyticsScripts";
import { generateTranslatedMetadata } from "@/lib/metadata";
import { faqNode, pageStructuredData } from "@/lib/structured-data";

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  return generateTranslatedMetadata("ContactPage", "/contact", locale);
}

export default async function ContactLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  const [t, nav] = await Promise.all([
    getTranslations({ locale, namespace: "ContactPage" }),
    getTranslations({ locale, namespace: "Navigation" }),
  ]);

  // The same questions the page shows
  const faq = ["timeline", "international", "solutions", "support"].map((key) => ({
    question: t(`faq.questions.${key}.question`),
    answer: t(`faq.questions.${key}.answer`),
  }));

  const data = await pageStructuredData(
    { type: "ContactPage", name: nav("contact"), description: t("meta.description"), path: "/contact", locale },
    faqNode(faq, locale),
  );

  return (
    <>
      <StructuredData data={data} />
      {children}
    </>
  );
}
