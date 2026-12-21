import { TRUTH_DATA } from '../data/truth';
import { useLang } from '../i18n';
import type { Lang } from '../i18n';

const COPY: Record<Lang, { label: string; title: JSX.Element }> = {
  es: {
    label: 'La verdad',
    title: <>el problema no es el producto.<br />es la <em>conversación.</em></>,
  },
  en: {
    label: 'The truth',
    title: <>the problem isn’t the product.<br />it’s the <em>conversation.</em></>,
  },
};

export default function Truth() {
  const lang = useLang();
  const t = COPY[lang];

  return (
    <section id="verdad" className="section truth">
      <div className="section-head">
        <div className="label reveal">
          <span className="num">03</span>
          <span>{t.label}</span>
        </div>
        <h2 className="title reveal delay-1">{t.title}</h2>
      </div>
      <div className="truth-grid">
        {TRUTH_DATA.map((d, i) => (
          <div key={i} className={`truth-card reveal delay-${i + 1}`}>
            <div className="idx">{d.idx[lang]}</div>
            <div className="stat">
              {d.stat}
              {d.unit && <span className="unit">{d.unit}</span>}
            </div>
            <p className="desc">{d.desc[lang]}</p>
            <div className="src">— {d.src[lang]}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
