import type { L } from '../i18n';

export interface CaseItem {
  id: string;
  title: string;
  client: string;
  slug?: string;
}

export interface TruthCard {
  idx: L;
  stat: string;
  unit: string;
  desc: L;
  src: L;
}

export interface FrameworkItem {
  acr: string;
  name: L;
  desc: L;
  num: string;
}

export interface TweakValues {
  labelGap: number;
  displayWeight: number;
  displayTracking: number;
  displayLeading: number;
  brand: string;
  showMarquee: boolean;
  showHeroMeta: boolean;
}

export interface CaseVideo {
  id: string;
  name: string;
  uploadDate: string;
  durationSec: number;
}

export interface CaseResult {
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  title: L;
  /** Lowercase display headline in the home's voice: [plain part, highlighted part]. */
  displayTitle: L<[string, string]>;
  shortTitle: L;
  market: string;
  years: string;
  category: L;
  summary: L;
  challenge: L;
  idea: L;
  execution: L<string[]>;
  results: CaseResult[];
  videos: CaseVideo[];
  awards?: L<string[]>;
}

export interface Market {
  slug: string;
  country: L;
  /** ISO 3166-1 alpha-2, used in schema.org areaServed. */
  countryCode: string;
  displayTitle: L<[string, string]>;
  summary: L;
  audience: L;
  regulation: L;
  approach: L<string[]>;
  /** Short Q&As rendered on the market page and emitted as FAQPage JSON-LD. */
  faqs: L<{ q: string; a: string }[]>;
  caseSlugs: string[];
}
