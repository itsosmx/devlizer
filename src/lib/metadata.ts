import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { generateMetadata, type SEOConfig } from '@/lib/seo';

export function generatePageMetadata(params: Omit<SEOConfig, 'type'>): Metadata {
  return generateMetadata(params);
}

export function generateArticleMetadata(params: Omit<SEOConfig, 'type'>): Metadata {
  return generateMetadata({ ...params, type: 'article' });
}

type PageNamespace = 'HomePage' | 'AboutPage' | 'ServicesPage' | 'PortfolioPage' | 'ContactPage';

/** Metadata of a static page, read from the `meta` block of its translations. */
export async function generateTranslatedMetadata(namespace: PageNamespace, url: string, locale: string) {
  const t = await getTranslations({ locale, namespace });
  return generatePageMetadata({ title: t('meta.title'), description: t('meta.description'), url, locale });
}
