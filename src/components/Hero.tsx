import MediaWithFallback from './MediaWithFallback';
import { useLang } from '../i18n';
import type { Lang } from '../i18n';

// "A content agency for ads haters." is the brand statement and stays in
// English in both versions; the supporting copy is what gets localized.
const COPY: Record<Lang, { tagline: JSX.Element; caseStudies: string; scroll: string }> = {
  es: {
    tagline: (
      <>
        <strong>A content agency for ads haters.</strong> Agencia de contenido y publicidad para
        casas de apuestas, iGaming y entretenimiento: convertimos el betting en contenido que la
        audiencia decide ver — no que tolera.
      </>
    ),
    caseStudies: 'CASE STUDIES',
    scroll: 'Scroll',
  },
  en: {
    tagline: (
      <>
        <strong>A content agency for ads haters.</strong> A content and advertising agency for
        betting operators, iGaming and entertainment: we turn betting into content the audience
        chooses to watch — not content they tolerate.
      </>
    ),
    caseStudies: 'CASE STUDIES',
    scroll: 'Scroll',
  },
};

export default function Hero() {
  const lang = useLang();
  const t = COPY[lang];

  return (
    <section id="top" className="hero">
      <MediaWithFallback
        className="hero-video"
        src="/bear-hero.mp4"
        poster="/bear-hero-poster.jpg"
        fallbackBg="#0a0a0a"
        posterGradient="radial-gradient(70% 90% at 70% 60%, rgba(230,253,49,0.06) 0%, rgba(0,0,0,0) 60%), linear-gradient(180deg, #0a0a0a 0%, #000 100%)"
        fallbackLabel="bear-hero.mp4 · cinematic loop"
        loopFade
      />
      <div className="hero-vignette" />
      <div className="hero-grid-overlay" />

      <div className="hero-content">
        <div className="hero-meta-top">
          <div>EST. 2024 · BOG / LATAM</div>
          <div>{t.caseStudies} <span>↗</span></div>
        </div>

        <div className="hero-bottom">
          <div className="hero-headline reveal" style={{ lineHeight: 1 }}>
            snack <span className="amp">&amp;</span> soda<span className="dot">.</span>
          </div>
          <div className="hero-sub">
            {/* The page's H1 is the value proposition; the wordmark above is the brand, not the topic. */}
            <h1 className="hero-tagline reveal delay-1">{t.tagline}</h1>
            <div className="hero-index reveal delay-2">
              <span>Issue N° 026</span>
              <span>·</span>
              <span>Vol. IV</span>
            </div>
          </div>
        </div>

        <div className="scroll-cue">
          <span>{t.scroll}</span>
          <span className="line" />
        </div>
      </div>
    </section>
  );
}
