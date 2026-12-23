import { useLang } from '../i18n';
import type { Lang } from '../i18n';

const COPY: Record<Lang, { label: string; title: JSX.Element }> = {
  es: {
    label: 'El manifiesto',
    title: <>lo decimos en <em>voz alta.</em></>,
  },
  en: {
    label: 'The manifesto',
    title: <>we say it <em>out loud.</em></>,
  },
};

// On the English site the player opens with English captions turned on.
export default function VideoEmbed() {
  const lang = useLang();
  const t = COPY[lang];

  return (
    <section id="manifiesto" className="section embed">
      <div className="section-head">
        <div className="label reveal">
          <span className="num">02</span>
          <span>{t.label}</span>
        </div>
        <h2 className="title reveal delay-1">{t.title}</h2>
      </div>
      <div className="embed-meta reveal">
        <span>· Manifesto / 02 · Snack &amp; Soda</span>
        <span>04:21 · YouTube</span>
      </div>
      <div className="embed-frame reveal" style={{ marginTop: 18 }}>
        <iframe
          src={`https://www.youtube.com/embed/Ncrsi9qwafE?rel=0&enablejsapi=1&autoplay=0&modestbranding=1&showinfo=0&iv_load_policy=3&color=white${lang === 'en' ? '&cc_load_policy=1&cc_lang_pref=en&hl=en' : ''}`}
          title="Snack & Soda Manifesto"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </section>
  );
}
