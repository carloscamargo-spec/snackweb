import { useState, useEffect } from 'react';
import MediaWithFallback from './MediaWithFallback';
import { useLang } from '../i18n';
import type { Lang } from '../i18n';

function useLiveCount(base: number, locale: string, interval = 2400) {
  const [count, setCount] = useState(base);
  useEffect(() => {
    const id = setInterval(() => {
      setCount((n) => n + Math.floor(Math.random() * 14) - 6);
    }, interval);
    return () => clearInterval(id);
  }, [interval]);
  return count.toLocaleString(locale);
}

const COPY: Record<Lang, { tag: string; num: string; headline: JSX.Element; body: string }> = {
  es: {
    tag: 'En vivo desde la rotación de usuarios',
    num: '01 — El Problema',
    headline: <>las casas de apuestas no tienen <em>clientes fieles.</em></>,
    body: 'Tienen usuarios en rotación. Las cuotas y los bonos ya no diferencian: son commodity. Cuando todos ofrecen lo mismo, la única ventaja sostenible es el contenido que tu marca crea.',
  },
  en: {
    tag: 'Live from the user churn',
    num: '01 — The Problem',
    headline: <>betting operators don’t have <em>loyal customers.</em></>,
    body: 'They have users in rotation. Odds and bonuses no longer differentiate: they’re a commodity. When everyone offers the same thing, the only sustainable advantage is the content your brand creates.',
  },
};

export default function Problem() {
  const lang = useLang();
  const t = COPY[lang];
  const count = useLiveCount(148_432, lang === 'es' ? 'es-CO' : 'en-US');

  return (
    <section id="problema" className="problem">
      {/* bear-speaks.mp4 doesn't exist yet — empty src renders the yellow
          fallback without 404ing on every visit. Set src when the video is ready. */}
      <MediaWithFallback
        className="problem-video"
        src=""
        fallbackBg="#e6fd31"
        fallbackLabel="bear-speaks.mp4 · placeholder"
      />
      <div className="problem-overlay" />
      <div className="problem-content">
        <div className="problem-tag reveal">
          <span className="dot" />
          {t.tag}
          <span className="problem-count">{count}</span>
        </div>
        <div className="problem-bottom">
          <div className="problem-num reveal">{t.num}</div>
          <h2 className="problem-headline reveal delay-1">{t.headline}</h2>
          <p className="problem-body reveal delay-2">{t.body}</p>
        </div>
      </div>
    </section>
  );
}
