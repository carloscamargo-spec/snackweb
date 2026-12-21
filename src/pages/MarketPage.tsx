import { useReveal } from '../hooks/useReveal';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import BearMascot from '../components/BearMascot';
import PageHero from '../components/PageHero';
import { CASE_STUDIES } from '../data/caseStudies';
import { MARKETS, MARKETS_REVIEWED } from '../data/markets';
import { casePath, marketPath, marketsPath, homePath } from '../routes';
import { useLang } from '../i18n';
import type { Lang } from '../i18n';
import type { Market } from '../types';

interface MarketPageProps {
  market: Market;
}

const pad = (n: number): string => String(n).padStart(2, '0');

interface PageCopy {
  crumbHome: string;
  crumbMarkets: string;
  heroLabel: string;
  heroMeta: string[];
  audienceLabel: string;
  audienceTitle: JSX.Element;
  frameLabel: string;
  frameTitle: JSX.Element;
  note: (reviewed: string) => string;
  howLabel: string;
  howTitle: JSX.Element;
  casesLabel: string;
  casesTitle: JSX.Element;
  faqLabel: string;
  faqTitle: JSX.Element;
  viewCase: string;
  ctaLabel: string;
  ctaTitle: (country: string) => JSX.Element;
  ctaBtn: string;
  othersLabel: string;
  othersAria: string;
}

const COPY: Record<Lang, PageCopy> = {
  es: {
    crumbHome: 'Inicio',
    crumbMarkets: 'Mercados',
    heroLabel: 'Agencia de contenido y publicidad',
    heroMeta: ['Casas de apuestas', 'iGaming', 'Entretenimiento'],
    audienceLabel: 'La audiencia',
    audienceTitle: <>quién <em>mira.</em></>,
    frameLabel: 'El marco',
    frameTitle: <>las reglas del <em>juego.</em></>,
    note: (reviewed) =>
      `Resumen de fuentes públicas a ${reviewed}. No es asesoría legal: revisamos cada campaña con el área legal del operador.`,
    howLabel: 'Cómo trabajamos',
    howTitle: <>nuestro <em>enfoque.</em></>,
    casesLabel: 'Casos',
    casesTitle: <>lo que ya <em>hicimos.</em></>,
    faqLabel: 'Preguntas frecuentes',
    faqTitle: <>lo que siempre <em>preguntan.</em></>,
    viewCase: 'Ver caso',
    ctaLabel: '07 — Hablemos',
    ctaTitle: (country) => <>¿operas en <em>{country.toLowerCase()}?</em></>,
    ctaBtn: 'Hablemos',
    othersLabel: 'Otros mercados',
    othersAria: 'Otros mercados',
  },
  en: {
    crumbHome: 'Home',
    crumbMarkets: 'Markets',
    heroLabel: 'Content and advertising agency',
    heroMeta: ['Betting operators', 'iGaming', 'Entertainment'],
    audienceLabel: 'The audience',
    audienceTitle: <>who’s <em>watching.</em></>,
    frameLabel: 'The framework',
    frameTitle: <>the rules of the <em>game.</em></>,
    note: (reviewed) =>
      `Summary of public sources as of ${reviewed}. Not legal advice: we review every campaign with the operator's legal team.`,
    howLabel: 'How we work',
    howTitle: <>our <em>approach.</em></>,
    casesLabel: 'Cases',
    casesTitle: <>what we’ve <em>already done.</em></>,
    faqLabel: 'FAQ',
    faqTitle: <>what everyone <em>asks.</em></>,
    viewCase: 'View case',
    ctaLabel: '07 — Let’s talk',
    ctaTitle: (country) => <>operating in <em>{country.toLowerCase()}?</em></>,
    ctaBtn: 'Let’s talk',
    othersLabel: 'Other markets',
    othersAria: 'Other markets',
  },
};

export default function MarketPage({ market }: MarketPageProps) {
  useReveal();
  const lang = useLang();
  const t = COPY[lang];
  const cases = CASE_STUDIES.filter((c) => market.caseSlugs.includes(c.slug));
  const others = MARKETS.filter((m) => m.slug !== market.slug);

  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/bear-parachute.webp"
          imagePosition="center 30%"
          crumbs={[
            { label: t.crumbHome, href: homePath(lang) },
            { label: t.crumbMarkets, href: marketsPath(lang) },
            { label: market.country[lang] },
          ]}
          label={<><span className="num">{market.countryCode}</span><span>{t.heroLabel}</span></>}
          title={<>{market.displayTitle[lang][0]} <em>{market.displayTitle[lang][1]}</em></>}
          tagline={market.summary[lang]}
          meta={t.heroMeta}
        />

        <section className="section page-case-section">
          <div className="section-head">
            <div className="label reveal"><span className="num">01</span><span>{t.audienceLabel}</span></div>
            <h2 className="title page-case-title reveal delay-1">{t.audienceTitle}</h2>
          </div>
          <div className="page-case-text reveal delay-2"><p>{market.audience[lang]}</p></div>
        </section>

        <section className="section page-case-section">
          <div className="section-head">
            <div className="label reveal"><span className="num">02</span><span>{t.frameLabel}</span></div>
            <h2 className="title page-case-title reveal delay-1">{t.frameTitle}</h2>
          </div>
          <div className="page-case-text reveal delay-2">
            <p>{market.regulation[lang]}</p>
            <p className="page-note">{t.note(MARKETS_REVIEWED[lang])}</p>
          </div>
        </section>

        <section className="section page-case-section">
          <div className="section-head">
            <div className="label reveal"><span className="num">03</span><span>{t.howLabel}</span></div>
            <h2 className="title page-case-title reveal delay-1">{t.howTitle}</h2>
          </div>
          <div className="page-case-text reveal delay-2">
            <ul>{market.approach[lang].map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </section>

        <section className="section cases">
          <div className="section-head">
            <div className="label reveal"><span className="num">04</span><span>{t.casesLabel}</span></div>
            <h2 className="title reveal delay-1">{t.casesTitle}</h2>
          </div>
          <ul className="cases-list page-case-grid">
            {cases.map((c, i) => (
              <li key={c.slug} className="item reveal">
                <a href={casePath(c.slug, lang)}>
                  <div className="thumb">
                    <img src={`https://i.ytimg.com/vi/${c.videos[0].id}/hqdefault.jpg`} alt="" loading="lazy" />
                    <span className="play" aria-hidden="true">▶</span>
                    <span className="case-num">{pad(i + 1)}</span>
                  </div>
                  <div className="num">CASE · {c.client.toUpperCase()} · {c.market.toUpperCase()}</div>
                  <h3 className="ttl">{c.displayTitle[lang][0]} <em>{c.displayTitle[lang][1]}</em></h3>
                  <span className="case-link">{t.viewCase} <span aria-hidden="true">→</span></span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="section page-case-section">
          <div className="section-head">
            <div className="label reveal"><span className="num">05</span><span>{t.faqLabel}</span></div>
            <h2 className="title page-case-title reveal delay-1">{t.faqTitle}</h2>
          </div>
          <div className="page-case-text reveal delay-2">
            {market.faqs[lang].map((f) => (
              <details key={f.q} className="market-faq">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="page-cta">
          <div className="page-cta-label">{t.ctaLabel}</div>
          <p className="page-cta-title">{t.ctaTitle(market.country[lang])}</p>
          <a className="form-submit" href={`${homePath(lang)}#contacto`}>{t.ctaBtn} <span className="arrow">→</span></a>
        </section>

        <section className="section page-more" aria-label={t.othersAria}>
          <div className="section-head">
            <div className="label"><span className="num">+</span><span>{t.othersLabel}</span></div>
          </div>
          <ul className="page-more-list">
            {others.map((m) => (
              <li key={m.slug}>
                <a href={marketPath(m.slug, lang)}>
                  <span className="page-more-client">{m.countryCode}</span>
                  <span className="page-more-title">{m.country[lang].toLowerCase()}<em>.</em></span>
                  <span className="page-more-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
      <BearMascot />
    </>
  );
}
