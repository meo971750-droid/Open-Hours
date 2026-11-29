import { portfolioConfig } from '../../config/portfolio';

export interface PortfolioHeadMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  siteName: string;
  imageUrl: string;
  imageWidth: string;
  imageHeight: string;
  imageAlt: string;
  firstName: string;
  lastName: string;
}

const PORTFOLIO_JSONLD_ID = 'zp-jsonld';
const HOME_JSONLD_ID = 'oh-jsonld';

const FORBIDDEN_JSONLD_KEYS = new Set([
  'birthDate',
  'age',
  'email',
  'telephone',
  'phone',
  'streetAddress',
  'addressLocality',
  'parent',
  'children',
  'spouse',
  'sibling',
  'alumniOf',
  'Review',
  'AggregateRating',
  'review',
  'aggregateRating',
]);

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

function getNormalizedSlug(slug: string): string {
  const cleaned = `/${slug.replace(/^\/+|\/+$/g, '')}`;
  return cleaned === '/' ? '' : cleaned;
}

export function buildPortfolioHeadData(): PortfolioHeadMeta {
  const { identity } = portfolioConfig;
  const base = trimTrailingSlash(identity.siteUrl);
  const path = getNormalizedSlug(identity.slug);
  const canonicalUrl = `${base}${path}`;

  const title = `${identity.fullName} | ${identity.headline}`;
  const description = `${identity.fullName}, digital growth and AI entrepreneur. Web design, SEO, AEO, GEO and AI automation. Founder of Open Hours, co-founder of Appsian.`;

  const rawPhoto = (identity.photo || '').trim();
  const imageUrl = rawPhoto.startsWith('http')
    ? rawPhoto
    : rawPhoto
      ? `${base}/${rawPhoto.replace(/^\/+/, '')}`
      : '';

  return {
    title,
    description,
    canonicalUrl,
    siteName: 'Open Hours',
    imageUrl,
    imageWidth: String(identity.photoWidth),
    imageHeight: String(identity.photoHeight),
    imageAlt: identity.photoAlt,
    firstName: identity.firstName,
    lastName: identity.lastName,
  };
}

export function getPortfolioSameAsUrls(): string[] {
  return [...portfolioConfig.socials]
    .sort((a, b) => a.order - b.order)
    .map((item) => item.url.trim())
    .filter((url) => /^https?:\/\//i.test(url));
}

export function buildPortfolioJsonLd(): Record<string, unknown> {
  const { identity, story, businesses } = portfolioConfig;
  const head = buildPortfolioHeadData();
  const baseUrl = trimTrailingSlash(identity.siteUrl);
  const personId = `${head.canonicalUrl}#person`;
  const sameAs = getPortfolioSameAsUrls();

  const appsianBiz = businesses.find((b) => b.id === 'appsian');
  const appsianUrl = appsianBiz?.url || story.links.appsianUrl || 'https://www.appsianai.digital/';

  const worksFor: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      name: 'Open Hours',
      url: baseUrl,
      founder: { '@id': personId },
    },
    {
      '@type': 'Organization',
      name: 'Appsian',
      url: appsianUrl,
      founder: { '@id': personId },
    },
  ];

  const personEntity: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: identity.fullName,
    givenName: identity.firstName,
    familyName: identity.lastName,
    alternateName: [identity.firstName],
    url: head.canonicalUrl,
    ...(head.imageUrl
      ? {
          image: {
            '@type': 'ImageObject',
            url: head.imageUrl,
            width: identity.photoWidth,
            height: identity.photoHeight,
            caption: identity.photoAlt,
          },
        }
      : {}),
    jobTitle: identity.headline,
    description: identity.shortBio,
    knowsAbout: [
      'Web design',
      'Search engine optimisation',
      'Answer engine optimisation',
      'Generative engine optimisation',
      'Digital marketing',
      'AI automation',
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: identity.countryCode,
    },
    worksFor,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: head.canonicalUrl,
    name: head.title,
    dateCreated: identity.dateCreated,
    dateModified: identity.dateModified,
    inLanguage: 'en',
    mainEntity: personEntity,
  };
}

export function validatePortfolioJsonLd(schema: Record<string, unknown>): string {
  const jsonText = JSON.stringify(schema).replace(/</g, '\\u003c');
  const parsed = JSON.parse(jsonText) as Record<string, unknown>;

  if (parsed['@type'] !== 'ProfilePage') {
    throw new Error('Portfolio JSON-LD root @type must be ProfilePage');
  }

  const mainEntity = parsed.mainEntity as Record<string, unknown> | undefined;
  if (!mainEntity || mainEntity['@type'] !== 'Person') {
    throw new Error('Portfolio JSON-LD mainEntity must be Person');
  }

  const scanKeys = (node: unknown) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(scanKeys);
      return;
    }
    for (const [key, val] of Object.entries(node)) {
      if (FORBIDDEN_JSONLD_KEYS.has(key)) {
        throw new Error(`Forbidden JSON-LD key detected: ${key}`);
      }
      if (key === '@type' && typeof val === 'string' && FORBIDDEN_JSONLD_KEYS.has(val)) {
        throw new Error(`Forbidden JSON-LD @type detected: ${val}`);
      }
      scanKeys(val);
    }
  };
  scanKeys(parsed);

  if (Array.isArray(mainEntity.sameAs) && mainEntity.sameAs.length === 0) {
    throw new Error('Empty sameAs array must be omitted from JSON-LD');
  }

  return jsonText;
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): HTMLMetaElement | null {
  if (!content) return null;
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
  tag.setAttribute('data-zp-head', 'true');
  return tag;
}

function removeMetaTag(attr: 'name' | 'property', key: string) {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

let lastAppliedKey = '';

export function applyPortfolioSeo(): void {
  if (typeof document === 'undefined') return;

  const head = buildPortfolioHeadData();
  const schema = buildPortfolioJsonLd();
  const jsonText = validatePortfolioJsonLd(schema);

  const signature = `${head.canonicalUrl}|${head.title}|${jsonText}`;
  if (
    lastAppliedKey === signature &&
    document.title === head.title &&
    document.getElementById(PORTFOLIO_JSONLD_ID)
  ) {
    return;
  }

  document.documentElement.lang = 'en';
  document.title = head.title;
  upsertCanonical(head.canonicalUrl);

  upsertMetaTag('name', 'description', head.description);
  upsertMetaTag('name', 'robots', 'index, follow, max-image-preview:large');

  upsertMetaTag('property', 'og:type', 'profile');
  upsertMetaTag('property', 'og:title', head.title);
  upsertMetaTag('property', 'og:description', head.description);
  upsertMetaTag('property', 'og:url', head.canonicalUrl);
  upsertMetaTag('property', 'og:site_name', head.siteName);

  if (head.imageUrl) {
    upsertMetaTag('property', 'og:image', head.imageUrl);
    upsertMetaTag('property', 'og:image:width', head.imageWidth);
    upsertMetaTag('property', 'og:image:height', head.imageHeight);
    upsertMetaTag('property', 'og:image:alt', head.imageAlt);
  }

  upsertMetaTag('property', 'profile:first_name', head.firstName);
  upsertMetaTag('property', 'profile:last_name', head.lastName);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', head.title);
  upsertMetaTag('name', 'twitter:description', head.description);
  if (head.imageUrl) {
    upsertMetaTag('name', 'twitter:image', head.imageUrl);
  }

  // Ensure the portfolio page owns a single valid JSON-LD script
  document.getElementById(HOME_JSONLD_ID)?.remove();

  let jsonLdScript = document.getElementById(PORTFOLIO_JSONLD_ID) as HTMLScriptElement | null;
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = PORTFOLIO_JSONLD_ID;
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }
  jsonLdScript.textContent = jsonText;

  lastAppliedKey = signature;
}

export function cleanupPortfolioSeo(): void {
  if (typeof document === 'undefined') return;
  lastAppliedKey = '';
  document.getElementById(PORTFOLIO_JSONLD_ID)?.remove();
  removeMetaTag('name', 'robots');
  removeMetaTag('property', 'og:image:width');
  removeMetaTag('property', 'og:image:height');
  removeMetaTag('property', 'profile:first_name');
  removeMetaTag('property', 'profile:last_name');
}

// Synchronously populate <head> before React commits the first portfolio frame
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  const normalized = window.location.pathname.replace(/\/+$/, '') || '/';
  if (normalized === getNormalizedSlug(portfolioConfig.slug)) {
    applyPortfolioSeo();
  }
}
