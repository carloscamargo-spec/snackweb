import { useState } from 'react';
import { useLang } from '../i18n';

const COPY = {
  es: { title: 'Compartir', copy: 'Copiar enlace', copied: 'Enlace copiado', manual: 'Copia este enlace:' },
  en: { title: 'Share', copy: 'Copy link', copied: 'Link copied', manual: 'Copy this link:' },
};

// Plain links to each network's share page: no third-party scripts or trackers.
export default function ShareLinks({ url, title }: { url: string; title: string }) {
  const t = COPY[useLang()];
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const networks = [
    { name: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: 'X', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${u}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt(t.manual, url);
    }
  };

  return (
    <div className="share">
      <h3>{t.title}</h3>
      <div className="share-row">
        <button type="button" className="share-btn share-copy" onClick={copy} aria-live="polite">
          {copied ? t.copied : t.copy}
        </button>
        {networks.map((n) => (
          <a key={n.name} className="share-btn" href={n.href} target="_blank" rel="noopener">{n.name}</a>
        ))}
      </div>
    </div>
  );
}
