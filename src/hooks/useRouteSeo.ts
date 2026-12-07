import { useEffect } from 'react';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface RouteSeoOptions {
  title: string;
  canonicalUrl: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

const BREADCRUMB_SCRIPT_ID = 'route-breadcrumb-jsonld';

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

function upsertMetaDescription(content: string) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function syncBreadcrumbSchema(breadcrumbs?: BreadcrumbItem[]) {
  const existing = document.getElementById(BREADCRUMB_SCRIPT_ID);
  if (!breadcrumbs || breadcrumbs.length === 0) {
    existing?.remove();
    return;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = BREADCRUMB_SCRIPT_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

/**
 * Synchronizes document title, canonical URL, meta description, and
 * route-level BreadcrumbList JSON-LD structured data for SPA routes.
 */
export function useRouteSeo({
  title,
  canonicalUrl,
  description,
  breadcrumbs,
}: RouteSeoOptions) {
  const breadcrumbKey = breadcrumbs ? JSON.stringify(breadcrumbs) : '';

  useEffect(() => {
    document.title = title;
    upsertCanonical(canonicalUrl);
    if (description) {
      upsertMetaDescription(description);
    }
    syncBreadcrumbSchema(breadcrumbs);
  }, [title, canonicalUrl, description, breadcrumbKey]);
}
