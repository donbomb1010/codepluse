import { useEffect } from 'react';
import { SITE_CONFIG, buildCanonicalUrl } from '../config/site';

interface SeoMetaOptions {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  keywords?: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function setMetaTag(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function useDocumentMeta({
  title,
  description,
  path = '/',
  noIndex = false,
  keywords,
  ogType = 'website',
  jsonLd
}: SeoMetaOptions) {
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const fullTitle = title.includes(SITE_CONFIG.brandName)
      ? title
      : `${title} | ${SITE_CONFIG.brandName}`;
    const canonical = buildCanonicalUrl(path);
    const ogImage = `${SITE_CONFIG.siteUrl}/og-cover.png`;

    document.title = fullTitle;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }

    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonical);
    setMetaTag('property', 'og:site_name', SITE_CONFIG.brandName);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonical);

    document.head
      .querySelectorAll('script[data-seo-jsonld="true"], script[data-static-seo="true"]')
      .forEach((n) => n.remove());
    if (jsonLdKey) {
      const parsed = JSON.parse(jsonLdKey) as Record<string, unknown> | Array<Record<string, unknown>>;
      const payload = Array.isArray(parsed)
        ? { '@context': 'https://schema.org', '@graph': parsed }
        : { '@context': 'https://schema.org', ...parsed };
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(payload);
      document.head.appendChild(script);
    }
  }, [title, description, path, noIndex, keywords, ogType, jsonLdKey]);
}
