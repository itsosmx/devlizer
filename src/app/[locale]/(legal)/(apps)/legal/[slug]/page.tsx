import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/blocks/markdown-renderer";
import { generatePageMetadata } from "@/lib/metadata";
import { getLegalPage } from "@/services/data";

interface LegalPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const legalPage = await getLegalPage(slug);

  if (!legalPage) {
    notFound();
  }

  return generatePageMetadata({
    title: legalPage.title,
    description: `${legalPage.title}. Published by Devlizer.`,
    url: `/legal/${legalPage.slug}`,
    englishOnly: true,
  });
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params;
  const legalPage = await getLegalPage(slug);

  if (!legalPage) {
    notFound();
  }

  // Legal documents are English only, so keep them left-to-right on the Arabic site too.
  return (
    <article lang="en" dir="ltr" className="px-4 sm:px-0">
      <h1>{legalPage.title}</h1>
      <MarkdownRenderer content={legalPage.content} />
    </article>
  );
}
