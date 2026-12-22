import { useLang, useAltPath, storeLangPref } from '../i18n';
import type { Lang } from '../i18n';
import { blogPath, homePath, casesPath, marketsPath, servicesPath } from '../routes';

interface FooterCopy {
  manifestoKey: string;
  manifesto: string;
  contactKey: string;
  navKey: string;
  problem: string;
  framework: string;
  cases: string;
  markets: string;
  talk: string;
  socialKey: string;
  languageKey: string;
  switchLabel: string;
  madeIn: string;
  privacy: string;
  terms: string;
}

const COPY: Record<Lang, FooterCopy> = {
  es: {
    manifestoKey: 'Manifiesto',
    manifesto:
      'Agencia de contenido y publicidad para casas de apuestas, iGaming y entretenimiento en LATAM. Hacemos contenido para audiencias que odian los anuncios.',
    contactKey: 'Contacto',
    navKey: 'Navegación',
    problem: 'El problema',
    framework: 'Framework',
    cases: 'Casos de éxito',
    markets: 'Mercados',
    talk: 'Hablemos',
    socialKey: 'Social',
    languageKey: 'Idioma',
    switchLabel: 'English version ↗',
    madeIn: 'Hecho en LATAM.',
    privacy: 'Privacidad',
    terms: 'Términos',
  },
  en: {
    manifestoKey: 'Manifesto',
    manifesto:
      'A content and advertising agency for betting operators, iGaming and entertainment in LATAM. We make content for audiences that hate ads.',
    contactKey: 'Contact',
    navKey: 'Navigation',
    problem: 'The problem',
    framework: 'Framework',
    cases: 'Case studies',
    markets: 'Markets',
    talk: 'Let’s talk',
    socialKey: 'Social',
    languageKey: 'Language',
    switchLabel: 'Versión en español ↗',
    madeIn: 'Made in LATAM.',
    privacy: 'Privacy',
    terms: 'Terms',
  },
};

export default function Footer() {
  const lang = useLang();
  const altPath = useAltPath();
  const t = COPY[lang];
  const home = homePath(lang);
  const altLang: Lang = lang === 'es' ? 'en' : 'es';

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col col-1">
          <div className="key">{t.manifestoKey}</div>
          <div className="val" style={{ maxWidth: '32ch', lineHeight: 1.5 }}>
            {t.manifesto}
          </div>
        </div>
        <div className="footer-col col-2">
          <div className="key">{t.contactKey}</div>
          <a className="val" href="mailto:carlos.camargo@snackandsoda.co">carlos.camargo@snackandsoda.co</a>
          <a className="val" href="mailto:andres.rodriguez@snackandsoda.co">andres.rodriguez@snackandsoda.co</a>
          <a className="val" href="https://snackandsoda.co">snackandsoda.co</a>
        </div>
        <div className="footer-col col-3">
          <div className="key">{t.navKey}</div>
          <a className="val" href={`${home}#problema`}>{t.problem}</a>
          <a className="val" href={servicesPath(lang)}>{lang === 'es' ? 'Servicios' : 'Services'}</a>
          <a className="val" href={`${home}#framework`}>{t.framework}</a>
          <a className="val" href={casesPath(lang)}>{t.cases}</a>
          <a className="val" href={marketsPath(lang)}>{t.markets}</a>
          <a className="val" href={blogPath(lang)}>Blog</a>
          <a className="val" href={`${home}#contacto`}>{t.talk}</a>
        </div>
        <div className="footer-col col-4">
          <div className="key">{t.socialKey}</div>
          <a className="val" href="https://www.instagram.com/snackandsoda/" target="_blank" rel="noopener">Instagram ↗</a>
          <a className="val" href="https://www.youtube.com/@SnackAndSoda" target="_blank" rel="noopener">YouTube ↗</a>
          <a className="val" href="https://www.tiktok.com/@snackandsoda.co" target="_blank" rel="noopener">TikTok ↗</a>
          <div className="key" style={{ marginTop: 14 }}>{t.languageKey}</div>
          <a className="val" href={altPath} onClick={() => storeLangPref(altLang)}>{t.switchLabel}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2026 Snack &amp; Soda. {t.madeIn}</div>
        <div className="right">
          <span>{t.privacy}</span>
          <span>{t.terms}</span>
          <span>v1.1.0</span>
        </div>
      </div>
    </footer>
  );
}
