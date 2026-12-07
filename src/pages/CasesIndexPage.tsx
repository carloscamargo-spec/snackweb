import { useReveal } from '../hooks/useReveal';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import BearMascot from '../components/BearMascot';
import PageHero from '../components/PageHero';
import { CASE_STUDIES } from '../data/caseStudies';
import { casePath, homePath } from '../routes';
import { useLang } from '../i18n';
import type { Lang } from '../i18n';

const pad = (n: number): string => String(n).padStart(2, '0');

interface PageCopy {
  crumbHome: string;
  crumbCases: string;
  heroLabel: string;
  heroTitle: JSX.Element;
  heroTagline: JSX.Element;
  clientsLabel: string;
  clientsTitle: JSX.Element;
  viewCase: string;
  ctaLabel: string;
  ctaTitle: JSX.Element;
  ctaBtn: string;
}

const COPY: Record<Lang, PageCopy> = {
  es: {
    crumbHome: 'Inicio',
    crumbCases: 'Casos',
    heroLabel: 'Casos de éxito',
    heroTitle: <>casos de éxito en <em>betting &amp; gaming.</em></>,
    heroTagline: (
      <>
        <strong>Aterrizamos donde la audiencia está.</strong> Campañas y productos para operadores
        de apuestas en Colombia y LATAM: del fútbol con René Higuita y Óscar Córdoba a la retención
        con inteligencia artificial.
      </>
    ),
    clientsLabel: 'Clientes',
    clientsTitle: <>contenido que la audiencia <em>eligió ver.</em></>,
    viewCase: 'Ver caso',
    ctaLabel: '07 — Hablemos',
    ctaTitle: <>¿tu marca es el <em>próximo caso?</em></>,
    ctaBtn: 'Hablemos',
  },
  en: {
    crumbHome: 'Home',
    crumbCases: 'Case studies',
    heroLabel: 'Case studies',
    heroTitle: <>case studies in <em>betting &amp; gaming.</em></>,
    heroTagline: (
      <>
        <strong>We land where the audience is.</strong> Campaigns and products for betting
        operators in Colombia and LATAM: from football with René Higuita and Óscar Córdoba to
        retention powered by artificial intelligence.
      </>
    ),
    clientsLabel: 'Clients',
    clientsTitle: <>content the audience <em>chose to watch.</em></>,
    viewCase: 'View case',
    ctaLabel: '07 — Let’s talk',
    ctaTitle: <>is your brand the <em>next case?</em></>,
    ctaBtn: 'Let’s talk',
  },
};

export default function CasesIndexPage() {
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
          crumbs={[{ label: t.crumbHome, href: homePath(lang) }, { label: t.crumbCases }]}
          label={<><span className="num">06</span><span>{t.heroLabel}</span></>}
          title={t.heroTitle}
          tagline={t.heroTagline}
          meta={['Wplay', 'YaJuego', 'LUKA']}
        />

        <section className="section cases">
          <div className="section-head">
            <div className="label reveal">
              <span className="num">{pad(CASE_STUDIES.length)}</span>
              <span>{t.clientsLabel}</span>
            </div>
            <h2 className="title reveal delay-1">{t.clientsTitle}</h2>
          </div>

          <ul className="cases-list page-case-grid">
            {CASE_STUDIES.map((c, i) => (
              <li key={c.slug} className="item reveal">
                <a href={casePath(c.slug, lang)}>
                  <div className="thumb">
                    <img src={`https://i.ytimg.com/vi/${c.videos[0].id}/hqdefault.jpg`} alt="" loading="lazy" />
                    <span className="play" aria-hidden="true">▶</span>
                    <span className="case-num">{pad(i + 1)}</span>
                  </div>
                  <div className="num">CASE / {pad(i + 1)} · {c.market.toUpperCase()} · {c.years}</div>
                  <h3 className="ttl">{c.displayTitle[lang][0]} <em>{c.displayTitle[lang][1]}</em></h3>
                  <p className="page-case-summary">{c.summary[lang]}</p>
                  <span className="case-link">{t.viewCase} <span aria-hidden="true">→</span></span>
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
