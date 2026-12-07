import { useLang } from '../i18n';
import type { Lang } from '../i18n';

const ITEMS: Record<Lang, string[]> = {
  es: ['betting', '&', 'gaming', '·', 'narrativa', '·', 'espectáculo', '·', 'latam', '·', 'fidelidad', '·', 'no ads', '·'],
  en: ['betting', '&', 'gaming', '·', 'storytelling', '·', 'spectacle', '·', 'latam', '·', 'loyalty', '·', 'no ads', '·'],
};

export default function Marquee() {
  const lang = useLang();
  const items = ITEMS[lang];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}
