import { CASE_STUDIES, findCaseStudy } from './data/caseStudies';
import { MARKETS, findMarket } from './data/markets';
import { ARTICLES, findArticle } from './data/articles';
import type { Article } from './data/articles';
import type { Lang } from './i18n';
import { LANGS, DEFAULT_LANG } from './i18n';
import type { CaseStudy, CaseVideo, Market } from './types';

export const SITE_URL = 'https://snackandsoda.co';
const ORG_ID = `${SITE_URL}/#organization`;

export type Route =
  | { kind: 'home'; path: string; lang: Lang }
  | { kind: 'services'; path: string; lang: Lang }
  | { kind: 'cases'; path: string; lang: Lang }
  | { kind: 'case'; path: string; lang: Lang; study: CaseStudy }
  | { kind: 'markets'; path: string; lang: Lang }
  | { kind: 'market'; path: string; lang: Lang; market: Market }
  | { kind: 'blog'; path: string; lang: Lang }
  | { kind: 'article'; path: string; lang: Lang; article: Article }
  | { kind: 'not-found'; path: string; lang: Lang };

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  jsonLd: object[];
}

/** Per-page head data the prerenderer applies to every route, meta or not. */
export interface HeadExtras {
  htmlLang: Lang;
  ogLocale: string;
  /** hreflang alternates for this page, plus x-default (the Spanish URL). */
  alternates: { hreflang: string; href: string }[];
}

// Netlify serves folder pages at their trailing-slash URL (and 301s the bare one),
// so every internal link, canonical and sitemap entry uses the trailing slash.
// English lives under /en/ with translated section segments (/en/cases/, /en/markets/);
// case and market slugs stay identical in both languages so mapping is 1:1.
const SEGMENTS: Record<Lang, { cases: string; markets: string; services: string }> = {
  es: { cases: 'casos', markets: 'mercados', services: 'servicios' },
  en: { cases: 'cases', markets: 'markets', services: 'services' },
};

export const homePath = (lang: Lang): string => (lang === 'es' ? '/' : '/en/');
export const casesPath = (lang: Lang): string =>
  lang === 'es' ? `/${SEGMENTS.es.cases}/` : `/en/${SEGMENTS.en.cases}/`;
export const casePath = (slug: string, lang: Lang): string => `${casesPath(lang)}${slug}/`;
export const marketsPath = (lang: Lang): string =>
  lang === 'es' ? `/${SEGMENTS.es.markets}/` : `/en/${SEGMENTS.en.markets}/`;
export const marketPath = (slug: string, lang: Lang): string => `${marketsPath(lang)}${slug}/`;
export const servicesPath = (lang: Lang): string =>
  lang === 'es' ? `/${SEGMENTS.es.services}/` : `/en/${SEGMENTS.en.services}/`;
export const blogPath = (lang: Lang): string => (lang === 'es' ? '/blog/' : '/en/blog/');
export const articlePath = (slug: string, lang: Lang): string => `${blogPath(lang)}${slug}/`;

// Every URL the build prerenders, in sitemap order.
const pathsFor = (lang: Lang): string[] => [
  homePath(lang),
  servicesPath(lang),
  casesPath(lang),
  ...CASE_STUDIES.map((c) => casePath(c.slug, lang)),
  marketsPath(lang),
  ...MARKETS.map((m) => marketPath(m.slug, lang)),
  blogPath(lang),
  ...ARTICLES.map((a) => articlePath(a.slug, lang)),
];
export const PRERENDER_PATHS: string[] = [...pathsFor('es'), ...pathsFor('en')];

export function resolveRoute(pathname: string): Route {
  let path = pathname.replace(/\/+$/, '') || '/';

  let lang: Lang = DEFAULT_LANG;
  if (path === '/en' || path.startsWith('/en/')) {
    lang = 'en';
    path = path.slice(3) || '/';
  }
  const seg = SEGMENTS[lang];

  if (path === '/') return { kind: 'home', path: homePath(lang), lang };
  if (path === `/${seg.services}`) return { kind: 'services', path: servicesPath(lang), lang };
  if (path === `/${seg.cases}`) return { kind: 'cases', path: casesPath(lang), lang };
  if (path === `/${seg.markets}`) return { kind: 'markets', path: marketsPath(lang), lang };

  if (path === '/blog') return { kind: 'blog', path: blogPath(lang), lang };

  const articleMatch = path.match(/^\/blog\/([a-z0-9-]+)$/);
  const article = articleMatch ? findArticle(articleMatch[1]) : undefined;
  if (article) return { kind: 'article', path: articlePath(article.slug, lang), lang, article };

  const caseMatch = path.match(new RegExp(`^/${seg.cases}/([a-z0-9-]+)$`));
  const study = caseMatch ? findCaseStudy(caseMatch[1]) : undefined;
  if (study) return { kind: 'case', path: casePath(study.slug, lang), lang, study };

  const marketMatch = path.match(new RegExp(`^/${seg.markets}/([a-z0-9-]+)$`));
  const market = marketMatch ? findMarket(marketMatch[1]) : undefined;
  if (market) return { kind: 'market', path: marketPath(market.slug, lang), lang, market };

  return { kind: 'not-found', path: pathname, lang };
}

/** The same page in the given language — used by the switcher, the banner and hreflang. */
export function pathInLang(route: Route, lang: Lang): string {
  switch (route.kind) {
    case 'services':
      return servicesPath(lang);
    case 'cases':
      return casesPath(lang);
    case 'case':
      return casePath(route.study.slug, lang);
    case 'markets':
      return marketsPath(lang);
    case 'market':
      return marketPath(route.market.slug, lang);
    case 'blog':
      return blogPath(lang);
    case 'article':
      return articlePath(route.article.slug, lang);
    default:
      return homePath(lang);
  }
}

export function headExtrasFor(pathname: string): HeadExtras {
  const route = resolveRoute(pathname);
  const alternates = [
    ...LANGS.map((l) => ({ hreflang: l, href: `${SITE_URL}${pathInLang(route, l)}` })),
    { hreflang: 'x-default', href: `${SITE_URL}${pathInLang(route, 'es')}` },
  ];
  return {
    htmlLang: route.lang,
    ogLocale: route.lang === 'es' ? 'es_CO' : 'en_US',
    alternates,
  };
}

const isoDuration = (sec: number): string => `PT${Math.floor(sec / 60)}M${sec % 60}S`;

const videoObject = (v: CaseVideo, study: CaseStudy, lang: Lang) => ({
  '@type': 'VideoObject',
  name: v.name,
  description: `${study.shortTitle[lang]}: ${study.summary[lang]}`,
  thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
  uploadDate: v.uploadDate,
  duration: isoDuration(v.durationSec),
  embedUrl: `https://www.youtube.com/embed/${v.id}`,
  contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
});

const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path}`,
  })),
});

const CRUMB_HOME: Record<Lang, string> = { es: 'Inicio', en: 'Home' };
const CRUMB_CASES: Record<Lang, string> = { es: 'Casos', en: 'Case studies' };
const CRUMB_MARKETS: Record<Lang, string> = { es: 'Mercados', en: 'Markets' };

// The Spanish home keeps the head written in index.html; every other page
// (the English home included) gets its own.
export function metaFor(route: Route): PageMeta | null {
  const { lang } = route;
  if (route.kind === 'not-found') return null;
  if (route.kind === 'home' && lang === 'es') return null;

  if (route.kind === 'home') {
    return {
      title: 'Advertising agency for betting operators & iGaming in LATAM | Snack & Soda',
      description:
        'Content and advertising agency for betting operators, iGaming and entertainment in Latin America. Campaigns for Wplay, YaJuego and LUKA.',
      canonical: `${SITE_URL}${homePath('en')}`,
      ogType: 'website',
      jsonLd: [],
    };
  }

  if (route.kind === 'blog') {
    const es = lang === 'es';
    return {
      title: es ? 'Blog: apuestas, gaming y entretenimiento | Snack & Soda' : 'Blog: betting, gaming and entertainment | Snack & Soda',
      description: es
        ? 'Ideas y análisis sobre apuestas, gaming y entretenimiento en Latinoamérica, de la agencia de contenido Snack & Soda.'
        : 'Ideas and analysis on betting, gaming and entertainment in Latin America, from content agency Snack & Soda.',
      canonical: `${SITE_URL}${blogPath(lang)}`,
      ogType: 'website',
      jsonLd: [
        breadcrumbs([
          { name: CRUMB_HOME[lang], path: homePath(lang) },
          { name: 'Blog', path: blogPath(lang) },
        ]),
      ],
    };
  }

  if (route.kind === 'article') {
    const { article } = route;
    const url = `${SITE_URL}${articlePath(article.slug, lang)}`;
    return {
      title: `${article.title[lang]} | Snack & Soda`,
      description: article.description[lang],
      canonical: url,
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          '@id': `${url}#article`,
          headline: article.title[lang],
          description: article.description[lang],
          datePublished: article.published,
          inLanguage: lang,
          image: `${SITE_URL}/og-image.jpg`,
          mainEntityOfPage: url,
          author: { '@type': 'Organization', '@id': ORG_ID, name: 'Snack & Soda', url: SITE_URL },
          publisher: { '@id': ORG_ID },
        },
        breadcrumbs([
          { name: CRUMB_HOME[lang], path: homePath(lang) },
          { name: 'Blog', path: blogPath(lang) },
          { name: article.title[lang], path: articlePath(article.slug, lang) },
        ]),
      ],
    };
  }

  if (route.kind === 'services') {
    const es = lang === 'es';
    const url = `${SITE_URL}${servicesPath(lang)}`;
    return {
      title: es
        ? 'Servicios: contenido, campañas y retención para iGaming | Snack & Soda'
        : 'Services: content, campaigns and retention for iGaming | Snack & Soda',
      description: es
        ? 'Campañas con talento deportivo, equipos de marketing dedicados (Marketing Teams), retención con IA y producción social-first para operadores de apuestas en LATAM.'
        : 'Campaigns with sports talent, dedicated marketing teams, AI-powered retention and social-first production for betting operators in LATAM.',
      canonical: url,
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${url}#service`,
          name: es
            ? 'Servicios de contenido y publicidad para betting, iGaming y entretenimiento'
            : 'Content and advertising services for betting, iGaming and entertainment',
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'Place', name: 'Latin America' },
          url,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: es ? 'Servicios Snack & Soda' : 'Snack & Soda services',
            itemListElement: (es
              ? ['Contenido y campañas', 'Marketing Teams (equipos dedicados)', 'Retención y gamificación con IA', 'Producción y social-first']
              : ['Content and campaigns', 'Marketing Teams (dedicated teams)', 'AI-powered retention and gamification', 'Production and social-first']
            ).map((n) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })),
          },
        },
        breadcrumbs([
          { name: CRUMB_HOME[lang], path: homePath(lang) },
          { name: es ? 'Servicios' : 'Services', path: servicesPath(lang) },
        ]),
      ],
    };
  }

  if (route.kind === 'cases') {
    const es = lang === 'es';
    return {
      title: es
        ? 'Casos de éxito: publicidad para casas de apuestas | Snack & Soda'
        : 'Case studies: advertising for betting operators | Snack & Soda',
      description: es
        ? 'Campañas de publicidad y contenido para Wplay, YaJuego y LUKA: casos de nuestra agencia para casas de apuestas e iGaming en Colombia y LATAM.'
        : 'Advertising and content campaigns for Wplay, YaJuego and LUKA: case studies from our agency for betting operators and iGaming in Colombia and LATAM.',
      canonical: `${SITE_URL}${casesPath(lang)}`,
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: es ? 'Casos de éxito de Snack & Soda' : 'Snack & Soda case studies',
          url: `${SITE_URL}${casesPath(lang)}`,
          inLanguage: lang,
          publisher: { '@id': ORG_ID },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: CASE_STUDIES.map((c, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `${SITE_URL}${casePath(c.slug, lang)}`,
              name: c.title[lang],
            })),
          },
        },
        breadcrumbs([
          { name: CRUMB_HOME[lang], path: homePath(lang) },
          { name: CRUMB_CASES[lang], path: casesPath(lang) },
        ]),
      ],
    };
  }

  if (route.kind === 'markets') {
    const es = lang === 'es';
    return {
      title: es
        ? 'Agencia de publicidad para casas de apuestas en LATAM | Snack & Soda'
        : 'Advertising agency for betting operators in LATAM | Snack & Soda',
      description: es
        ? 'Publicidad y contenido para casas de apuestas e iGaming en Colombia, México, Perú, Argentina, Ecuador, El Salvador y Honduras.'
        : 'Advertising and content for betting operators and iGaming in Colombia, Mexico, Peru, Argentina, Ecuador, El Salvador and Honduras.',
      canonical: `${SITE_URL}${marketsPath(lang)}`,
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: es ? 'Mercados de Snack & Soda en LATAM' : 'Snack & Soda markets in LATAM',
          url: `${SITE_URL}${marketsPath(lang)}`,
          inLanguage: lang,
          publisher: { '@id': ORG_ID },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: MARKETS.map((m, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `${SITE_URL}${marketPath(m.slug, lang)}`,
              name: es
                ? `Publicidad para casas de apuestas en ${m.country.es}`
                : `Advertising for betting operators in ${m.country.en}`,
            })),
          },
        },
        breadcrumbs([
          { name: CRUMB_HOME[lang], path: homePath(lang) },
          { name: CRUMB_MARKETS[lang], path: marketsPath(lang) },
        ]),
      ],
    };
  }

  if (route.kind === 'market') {
    const { market } = route;
    const es = lang === 'es';
    const url = `${SITE_URL}${marketPath(market.slug, lang)}`;
    const summary = market.summary[lang];
    return {
      title: es
        ? `Agencia de publicidad para casas de apuestas en ${market.country.es} | Snack & Soda`
        : `Advertising agency for betting operators in ${market.country.en} | Snack & Soda`,
      description: summary.length > 155 ? `${summary.slice(0, 152).trimEnd()}…` : summary,
      canonical: url,
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${url}#service`,
          name: es
            ? `Publicidad y contenido para casas de apuestas e iGaming en ${market.country.es}`
            : `Advertising and content for betting operators and iGaming in ${market.country.en}`,
          serviceType: es
            ? 'Agencia de contenido y publicidad para casas de apuestas e iGaming'
            : 'Content and advertising agency for betting operators and iGaming',
          description: summary,
          url,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'Country', name: market.country[lang], identifier: market.countryCode },
          audience: {
            '@type': 'BusinessAudience',
            audienceType: es
              ? `Operadores de apuestas deportivas, casinos online y marcas de iGaming en ${market.country.es}`
              : `Sports betting operators, online casinos and iGaming brands in ${market.country.en}`,
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: market.faqs[lang].map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        breadcrumbs([
          { name: CRUMB_HOME[lang], path: homePath(lang) },
          { name: CRUMB_MARKETS[lang], path: marketsPath(lang) },
          { name: market.country[lang], path: marketPath(market.slug, lang) },
        ]),
      ],
    };
  }

  const { study } = route;
  const es = lang === 'es';
  const url = `${SITE_URL}${casePath(study.slug, lang)}`;
  const summary = study.summary[lang];
  return {
    title: es
      ? `${study.shortTitle.es} | Caso de publicidad · Snack & Soda`
      : `${study.shortTitle.en} | Advertising case study · Snack & Soda`,
    description: summary.length > 155 ? `${summary.slice(0, 152).trimEnd()}…` : summary,
    canonical: url,
    ogType: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        '@id': `${url}#case`,
        name: study.title[lang],
        headline: study.title[lang],
        description: summary,
        url,
        inLanguage: lang,
        genre: es ? 'Caso de éxito' : 'Case study',
        creator: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        sourceOrganization: { '@type': 'Organization', name: study.client },
        about: study.category[lang],
        spatialCoverage: study.market,
        ...(study.awards ? { award: study.awards[lang] } : {}),
        video: study.videos.map((v) => videoObject(v, study, lang)),
      },
      breadcrumbs([
        { name: CRUMB_HOME[lang], path: homePath(lang) },
        { name: CRUMB_CASES[lang], path: casesPath(lang) },
        { name: study.shortTitle[lang], path: casePath(study.slug, lang) },
      ]),
    ],
  };
}
