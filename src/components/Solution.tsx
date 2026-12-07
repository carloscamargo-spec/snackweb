import { useLang } from '../i18n';
import type { Lang } from '../i18n';

interface SolutionCopy {
  eyebrow: string;
  title: JSX.Element;
  sub: string;
  steps: JSX.Element[];
  quote: JSX.Element;
  quoteMeta: string;
}

const COPY: Record<Lang, SolutionCopy> = {
  es: {
    eyebrow: 'La solución',
    title: <>el <em>orden</em><br />importa.</>,
    sub: 'y casi todos lo invierten.',
    steps: [
      <>primero <em>entretenimiento.</em></>,
      <>luego <em>marketing.</em></>,
      <>al final, <em>conversión.</em></>,
    ],
    quote: <>La marca no interrumpe la historia —{' '}<strong>es la historia.</strong></>,
    quoteMeta: '— Tesis 04 / Vol. IV',
  },
  en: {
    eyebrow: 'The solution',
    title: <>the <em>order</em><br />matters.</>,
    sub: 'and almost everyone gets it backwards.',
    steps: [
      <>first, <em>entertainment.</em></>,
      <>then, <em>marketing.</em></>,
      <>last, <em>conversion.</em></>,
    ],
    quote: <>The brand doesn’t interrupt the story —{' '}<strong>it is the story.</strong></>,
    quoteMeta: '— Thesis 04 / Vol. IV',
  },
};

export default function Solution() {
  const lang = useLang();
  const t = COPY[lang];

  return (
    <section className="section solution">
      <div className="solution-inner">
        <div className="sol-eyebrow reveal">
          <span className="sol-num">04</span>
          <span>{t.eyebrow}</span>
        </div>

        <h2 className="sol-title reveal delay-1">{t.title}</h2>

        <p className="sol-sub reveal delay-2">{t.sub}</p>

        <div className="sol-steps">
          {t.steps.map((label, i) => (
            <div key={i} className={`sol-step reveal ${i === 0 ? 'delay-2' : i === 1 ? 'delay-3' : 'sol-delay-4'}`}>
              <span className="sol-step-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="sol-step-label">{label}</span>
            </div>
          ))}
        </div>

        <div className="sol-quote reveal sol-delay-5">
          <p>{t.quote}</p>
          <span className="sol-quote-meta">{t.quoteMeta}</span>
        </div>
      </div>
    </section>
  );
}
