import { useReveal } from '../hooks/useReveal';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import BearMascot from '../components/BearMascot';
import PageHero from '../components/PageHero';
import { MARKETS } from '../data/markets';
import { marketPath, homePath } from '../routes';
import { useLang } from '../i18n';
import type { Lang } from '../i18n';

interface PageCopy {
  crumbHome: string;
  crumbMarkets: string;
  heroLabel: string;
  heroTitle: JSX.Element;
  heroTagline: JSX.Element;
  countriesLabel: string;
  countriesTitle: JSX.Element;
  ctaLabel: string;
  ctaTitle: JSX.Element;
  ctaBtn: string;
}

const COPY: Record<Lang, PageCopy> = {
  es: {
    crumbHome: 'Inicio',
    crumbMarkets: 'Mercados',
    heroLabel: 'Mercados',
    heroTitle: <>publicidad para casas de apuestas en <em>latam.</em></>,
    heroTagline: (
      <>
        <strong>Aterrizamos donde está tu audiencia.</strong> Contenido y publicidad para operadores de
        apuestas e iGaming en Colombia, México, Perú, Argentina, Ecuador y Centroamérica.
      </>
    ),
    countriesLabel: 'Países',
    countriesTitle: <>un idioma, <em>muchas hinchadas.</em></>,
    ctaLabel: '07 — Hablemos',
    ctaTitle: <>¿en qué país <em>juegas?</em></>,
    ctaBtn: 'Hablemos',
  },
  en: {
    crumbHome: 'Home',
    crumbMarkets: 'Markets',
    heroLabel: 'Markets',
    heroTitle: <>advertising for betting operators in <em>latam.</em></>,
    heroTagline: (
      <>
        <strong>We land where your audience is.</strong> Content and advertising for betting and
        iGaming operators in Colombia, Mexico, Peru, Argentina, Ecuador and Central America.
      </>
    ),
    countriesLabel: 'Countries',
    countriesTitle: <>one language, <em>many fan bases.</em></>,
    ctaLabel: '07 — Let’s talk',
    ctaTitle: <>which country do you <em>play in?</em></>,
    ctaBtn: 'Let’s talk',
  },
};

export default function MarketsIndexPage() {
  useReveal();
  const lang = useLang();
  const t = COPY[lang];

  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/bear-parachute.webp"
          imagePosition="center 30%"
          crumbs={[{ label: t.crumbHome, href: homePath(lang) }, { label: t.crumbMarkets }]}
          label={<><span className="num">LATAM</span><span>{t.heroLabel}</span></>}
          title={t.heroTitle}
          tagline={t.heroTagline}
          meta={MARKETS.map((m) => m.countryCode)}
        />

        <section className="section page-more">
          <div className="section-head">
            <div className="label reveal"><span className="num">{String(MARKETS.length).padStart(2, '0')}</span><span>{t.countriesLabel}</span></div>
            <h2 className="title reveal delay-1">{t.countriesTitle}</h2>
          </div>
          <ul className="page-more-list">
            {MARKETS.map((m) => (
              <li key={m.slug} className="reveal">
                <a href={marketPath(m.slug, lang)}>
                  <span className="page-more-client">{m.countryCode}</span>
                  <span className="page-more-title">{m.country[lang].toLowerCase()}<em>.</em></span>
                  <span className="page-more-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="page-cta">
          <div className="page-cta-label">{t.ctaLabel}</div>
          <p className="page-cta-title">{t.ctaTitle}</p>
          <a className="form-submit" href={`${homePath(lang)}#contacto`}>{t.ctaBtn} <span className="arrow">→</span></a>
        </section>
      </main>
      <Footer />
      <BearMascot />
    </>
  );
}
