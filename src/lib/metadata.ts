import type { Metadata } from 'next';
import { localizedPath, type Locale } from './locale';
import { getPortfolio } from '../data/localized';

// Preview metadata uses its deployment host unless a public site URL is explicit.
const previewHost = process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL;
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || (previewHost ? `https://${previewHost}` : 'https://hyeonse.dev'));

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: localizedPath(locale, path), languages: { ko: path, en: localizedPath('en', path), 'x-default': path } },
    openGraph: { siteName: locale === 'ko' ? '임현세 — Frontend Engineer' : 'Hyeonse Im — Frontend Engineer', title, description, url: localizedPath(locale, path), type: 'website', locale: locale === 'ko' ? 'ko_KR' : 'en_US', alternateLocale: locale === 'ko' ? 'en_US' : 'ko_KR', images: [{ url: '/social.png', width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/social.png'] },
  };
}

export function rootMetadata(locale: Locale): Metadata {
  const { profile } = getPortfolio(locale);
  return {
    metadataBase: siteUrl,
    title: { default: locale === 'ko' ? '임현세 — Frontend Engineer' : 'Hyeonse Im — Frontend Engineer', template: locale === 'ko' ? '%s | 임현세' : '%s | Hyeonse Im' },
    description: profile.identity.headline,
    icons: { icon: '/favicon.svg' },
    ...(process.env.VERCEL_ENV === 'preview' ? { robots: { index: false, follow: false } } : {}),
  };
}
