import { useEffect, useState } from 'react';
import { useLang, readLangPref, storeLangPref, dismissLangBanner } from '../i18n';
import type { Lang } from '../i18n';

interface LangBannerProps {
  /** Path of the current page in the other language. */
  altHref: string;
}

// Suggests — never forces — the other language when the browser's language
// doesn't match the page. An explicit choice (switcher or banner) is stored
// and the banner never shows again; crawlers see nothing (client-only).
export default function LangBanner({ altHref }: LangBannerProps) {
  const lang = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (readLangPref() !== null) return; // already chose, or dismissed
    const browser = (navigator.language || '').toLowerCase();
    const wantsSpanish = browser.startsWith('es');
    if (lang === 'es' && !wantsSpanish) setShow(true);
    if (lang === 'en' && wantsSpanish) setShow(true);
  }, [lang]);

  if (!show) return null;

  const target: Lang = lang === 'es' ? 'en' : 'es';
  const copy =
    target === 'en'
      ? { text: 'This site is also available in English.', cta: 'View in English', close: 'Dismiss' }
      : { text: 'Este sitio también está disponible en español.', cta: 'Ver en español', close: 'Cerrar' };

  return (
    <div className="lang-banner" role="region" aria-label="Language suggestion">
      <span className="lang-banner-text">{copy.text}</span>
      <a className="lang-banner-cta" href={altHref} onClick={() => storeLangPref(target)}>
        {copy.cta} <span aria-hidden="true">→</span>
      </a>
      <button
        className="lang-banner-close"
        onClick={() => {
          dismissLangBanner();
          setShow(false);
        }}
        aria-label={copy.close}
      >
        ✕
      </button>
    </div>
  );
}
