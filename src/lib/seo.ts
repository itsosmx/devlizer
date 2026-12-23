import { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { absoluteUrl, site } from '@/lib/site';

export interface SEOConfig {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  imageSize?: { width: number; height: number };
  /** Path without the language prefix. Without it no canonical is emitted. */
  url?: string;
  type?: 'website' | 'article';
  locale?: string;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  category?: string;
  tags?: string[];
  noIndex?: boolean;
  /** The content exists in English only: both language URLs point to the English one. */
  englishOnly?: boolean;
}

const defaultKeywords = [
  'software company in Egypt',
  'website development',
  'mobile app development',
  'SaaS development',
  'business automation',
  'AI integration',
  'custom software',
  'devlizer',
];

/** Absolute URL of a path in the given language, following the i18n prefix rules. */
export function getLocalizedUrl(path: string, locale: string) {
  return `${site.url}${getPathname({ href: path, locale: locale as (typeof routing.locales)[number] })}`;
}

export function getLanguageAlternates(path: string) {
  return {
    ...Object.fromEntries(routing.locales.map((locale) => [locale, getLocalizedUrl(path, locale)])),
    'x-default': getLocalizedUrl(path, routing.defaultLocale),
  };
}

export function generateMetadata(config: SEOConfig = {}): Metadata {
  const {
    title,
    description = site.description,
    keywords = defaultKeywords,
    image,
    imageSize = { width: 1200, height: 630 },
    url,
    type = 'website',
    locale = routing.defaultLocale,
    author = site.name,
    publishedTime,
    modifiedTime,
    category,
    tags,
    noIndex = false,
    englishOnly = false,
  } = config;

  const metaTitle = [title, site.name].filter(Boolean).join(' | ');
  const contentLocale = englishOnly ? 'en' : locale;
  const canonical = url ? getLocalizedUrl(url, contentLocale) : undefined;
  const metaImage = image
    ? { url: absoluteUrl(image), ...imageSize, alt: metaTitle }
    : { url: absoluteUrl(site.logo.path), width: site.logo.width, height: site.logo.height, alt: metaTitle };

  const openGraph = {
    locale: contentLocale === 'ar' ? 'ar_EG' : 'en_US',
    url: canonical,
    title: metaTitle,
    description,
    siteName: site.name,
    images: [metaImage],
  };

  return {
    metadataBase: new URL(site.url),
    title: metaTitle,
    description,
    keywords: keywords.join(', '),
    authors: [{ name: author, url: site.url }],
    creator: author,
    publisher: site.name,
    applicationName: site.name,
    appleWebApp: {
      capable: true,
      title: site.name,
      statusBarStyle: 'black-translucent',
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
    openGraph: type === 'article'
      ? { ...openGraph, type, publishedTime, modifiedTime, authors: [author], tags, section: category }
      : { ...openGraph, type },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: metaTitle,
      description,
      images: [metaImage.url],
      creator: '@devlizer',
      site: '@devlizer',
    },
    alternates: canonical
      ? { canonical, languages: englishOnly ? undefined : getLanguageAlternates(url!) }
      : undefined,
    // Bing's index also feeds ChatGPT search and Copilot, so verify the site there too.
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
    category,
    referrer: 'origin-when-cross-origin',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}
