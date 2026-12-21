import { useReveal } from '../hooks/useReveal';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import BearMascot from '../components/BearMascot';
import PageHero from '../components/PageHero';
import { homePath, casesPath } from '../routes';
import { useLang } from '../i18n';
import type { Lang } from '../i18n';

const pad = (n: number): string => String(n).padStart(2, '0');

interface ServiceBlock {
  label: string;
  title: [string, string];
  body: string;
  bullets: string[];
}

interface PageCopy {
  crumbHome: string;
  crumbServices: string;
  heroLabel: string;
  heroTitle: JSX.Element;
  heroTagline: JSX.Element;
  heroMeta: string[];
  services: ServiceBlock[];
  casesLink: string;
  ctaLabel: string;
  ctaTitle: JSX.Element;
  ctaBtn: string;
}

const COPY: Record<Lang, PageCopy> = {
  es: {
    crumbHome: 'Inicio',
    crumbServices: 'Servicios',
    heroLabel: 'Servicios',
    heroTitle: <>primero entretenimiento, luego marketing, al final <em>conversión.</em></>,
    heroTagline: (
      <>
        <strong>Cuatro maneras de trabajar con nosotros.</strong> De la campaña con talento
        deportivo al equipo de marketing dedicado — todo construido para la categoría de betting,
        gaming y entretenimiento en LATAM.
      </>
    ),
    heroMeta: ['Betting', 'iGaming', 'Entretenimiento', 'LATAM'],
    services: [
      {
        label: 'Contenido & campañas',
        title: ['campañas que la audiencia', 'elige ver.'],
        body: 'Plataformas creativas de largo aliento para operadores: un territorio de marca que sostiene temporadas enteras, no piezas sueltas.',
        bullets: [
          'Territorios de marca y plataformas creativas (el "power" de Wplay, "Diversión que Paga" de YaJuego).',
          'Campañas con talento deportivo con guion propio: Higuita y Óscar Córdoba como cómplices, no como caras.',
          'Series de producto: registro, recargas y bonos contados como entretenimiento.',
          'Comunicación solo para operadores licenciados, con juego responsable desde el guion.',
        ],
      },
      {
        label: 'Marketing Teams',
        title: ['un equipo de marketing', 'dedicado.'],
        body: 'Tu equipo de mercadeo, operado por nosotros. Tres modelos según la etapa de tu operación — todos incluyen inteligencia artificial para diseño y video.',
        bullets: [
          'START: para operaciones que arrancan — marca, contenido base y presencia constante.',
          'GROWTH: para operaciones en crecimiento — campañas, contenido continuo y optimización.',
          'SCALE: para operaciones consolidadas — equipo completo, producción y estrategia multi-mercado.',
          'IA integrada para diseño y video en los tres modelos.',
        ],
      },
      {
        label: 'Retención & gamificación',
        title: ['usuarios que', 'vuelven.'],
        body: 'La retención es la nueva adquisición. Con LUKA, nuestra plataforma de IA, convertimos la relación con el operador en algo que el usuario disfruta — puntos, experiencias y juego entretenido.',
        bullets: [
          'LUKA: plataforma de gamificación y engagement con IA para productos de suerte y azar.',
          'Sistemas de puntos y experiencias de juego orientados a fidelización.',
          'Estrategia de retención basada en comportamiento, no solo en bonos.',
        ],
      },
      {
        label: 'Producción & social',
        title: ['hecho para el', 'celular.'],
        body: 'Rodamos donde la vida pasa — barberías, talleres, salas de casa — y producimos para las pantallas donde la audiencia realmente está.',
        bullets: [
          'Producción audiovisual social-first: vertical, nativa, pensada para redes.',
          'Contenido con creadores e influencers locales por mercado.',
          'Piezas de campaña, product content y always-on para TikTok, Instagram y YouTube.',
        ],
      },
    ],
    casesLink: 'Ver los casos',
    ctaLabel: '07 — Hablemos',
    ctaTitle: <>¿armamos el <em>plan?</em></>,
    ctaBtn: 'Hablemos',
  },
  en: {
    crumbHome: 'Home',
    crumbServices: 'Services',
    heroLabel: 'Services',
    heroTitle: <>first entertainment, then marketing, last <em>conversion.</em></>,
    heroTagline: (
      <>
        <strong>Four ways to work with us.</strong> From sports-talent campaigns to a dedicated
        marketing team — all built for the betting, gaming and entertainment category in LATAM.
      </>
    ),
    heroMeta: ['Betting', 'iGaming', 'Entertainment', 'LATAM'],
    services: [
      {
        label: 'Content & campaigns',
        title: ['campaigns the audience', 'chooses to watch.'],
        body: 'Long-running creative platforms for operators: a brand territory that carries whole seasons, not one-off pieces.',
        bullets: [
          'Brand territories and creative platforms (Wplay\u2019s "power", YaJuego\u2019s "Fun that Pays").',
          'Sports-talent campaigns with a voice of their own: Higuita and Óscar Córdoba as accomplices, not faces.',
          'Product series: sign-ups, top-ups and bonuses told as entertainment.',
          'Communication only for licensed operators, with responsible gaming from the script onward.',
        ],
      },
      {
        label: 'Marketing Teams',
        title: ['a dedicated', 'marketing team.'],
        body: 'Your marketing department, run by us. Three models depending on the stage of your operation — all include AI for design and video.',
        bullets: [
          'START: for operations just launching — brand, core content and constant presence.',
          'GROWTH: for growing operations — campaigns, continuous content and optimization.',
          'SCALE: for consolidated operations — full team, production and multi-market strategy.',
          'AI built into design and video across all three models.',
        ],
      },
      {
        label: 'Retention & gamification',
        title: ['users who', 'come back.'],
        body: 'Retention is the new acquisition. With LUKA, our AI platform, we turn the relationship with the operator into something users enjoy — points, experiences and entertaining play.',
        bullets: [
          'LUKA: AI-powered gamification and engagement platform for games-of-chance products.',
          'Points systems and play experiences geared toward loyalty.',
          'Retention strategy based on behavior, not just bonuses.',
        ],
      },
      {
        label: 'Production & social',
        title: ['made for the', 'phone.'],
        body: 'We shoot where life happens — barbershops, mechanic shops, living rooms — and produce for the screens where the audience actually is.',
        bullets: [
          'Social-first audiovisual production: vertical, native, built for feeds.',
          'Content with local creators and influencers per market.',
          'Campaign pieces, product content and always-on for TikTok, Instagram and YouTube.',
        ],
      },
    ],
    casesLink: 'View the cases',
    ctaLabel: '07 — Let\u2019s talk',
    ctaTitle: <>shall we build the <em>plan?</em></>,
    ctaBtn: 'Let\u2019s talk',
  },
};

export default function ServicesPage() {
  useReveal();
  const lang = useLang();
  const t = COPY[lang];

  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/bear-beach.webp"
          imagePosition="center 35%"
          crumbs={[{ label: t.crumbHome, href: homePath(lang) }, { label: t.crumbServices }]}
          label={<><span className="num">S&S</span><span>{t.heroLabel}</span></>}
          title={t.heroTitle}
          tagline={t.heroTagline}
          meta={t.heroMeta}
        />

        {t.services.map((svc, i) => (
          <section key={svc.label} className="section page-case-section">
            <div className="section-head">
              <div className="label reveal">
                <span className="num">{pad(i + 1)}</span>
                <span>{svc.label}</span>
              </div>
              <h2 className="title page-case-title reveal delay-1">
                {svc.title[0]} <em>{svc.title[1]}</em>
              </h2>
            </div>
            <div className="page-case-text reveal delay-2">
              <p>{svc.body}</p>
              <ul>
                {svc.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </section>
        ))}

        <section className="section page-more" aria-label={t.casesLink}>
          <ul className="page-more-list">
            <li>
              <a href={casesPath(lang)}>
                <span className="page-more-client">CASES</span>
                <span className="page-more-title">{t.casesLink.toLowerCase()}<em>.</em></span>
                <span className="page-more-arrow" aria-hidden="true">→</span>
              </a>
            </li>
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
