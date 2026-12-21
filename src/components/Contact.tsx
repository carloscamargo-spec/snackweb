import { useState } from 'react';
import { MARKETS } from '../data/markets';
import { marketPath } from '../routes';
import { useLang } from '../i18n';
import type { Lang } from '../i18n';

type SubmitStatus = 'idle' | 'sent' | 'error';

const TOAST_MS: Record<Exclude<SubmitStatus, 'idle'>, number> = { sent: 3200, error: 6000 };

interface ContactCopy {
  bearTag: string;
  eyebrow: string;
  headline: JSX.Element;
  body: string;
  emailKey: string;
  siteKey: string;
  whatsappKey: string;
  responseKey: string;
  responseVal: string;
  marketsKey: string;
  marketTitle: (country: string) => string;
  nameLabel: string;
  namePh: string;
  emailLabel: string;
  emailPh: string;
  companyLabel: string;
  companyPh: string;
  messageLabel: string;
  messagePh: string;
  foot: string;
  sending: string;
  send: string;
  toastError: string;
  toastSent: string;
}

const COPY: Record<Lang, ContactCopy> = {
  es: {
    bearTag: 'dile hola al oso',
    eyebrow: '07 — Hablemos',
    headline: <>conoce el <em>modelo.</em></>,
    body: 'Cuéntanos sobre tu operación. Mercado, vertical, tamaño, objetivos. En 48h te respondemos con una visión clara y el primer paso para hacerlo realidad.',
    emailKey: 'Email directo',
    siteKey: 'Sitio',
    whatsappKey: 'WhatsApp',
    responseKey: 'Tiempo de respuesta',
    responseVal: '≤ 48 horas',
    marketsKey: 'Mercados',
    marketTitle: (country) => `Publicidad para casas de apuestas en ${country}`,
    nameLabel: 'Nombre',
    namePh: 'Cómo te llamas',
    emailLabel: 'Email',
    emailPh: 'tu@email.com',
    companyLabel: 'Empresa / Operador',
    companyPh: 'Nombre del operador',
    messageLabel: 'Mensaje',
    messagePh: 'Mercado, vertical, lo que necesitas resolver',
    foot: 'Al enviar aceptas nuestra política de privacidad. Sin spam, sin newsletters automáticos.',
    sending: 'Enviando…',
    send: 'Enviar',
    toastError: 'No pudimos enviarlo. Escríbenos a carlos.camargo@snackandsoda.co o por WhatsApp.',
    toastSent: 'Recibido. Respondemos en menos de 48h.',
  },
  en: {
    bearTag: 'say hi to the bear',
    eyebrow: '07 — Let’s talk',
    headline: <>meet the <em>model.</em></>,
    body: 'Tell us about your operation. Market, vertical, size, goals. Within 48h we’ll get back to you with a clear vision and the first step to make it happen.',
    emailKey: 'Direct email',
    siteKey: 'Site',
    whatsappKey: 'WhatsApp',
    responseKey: 'Response time',
    responseVal: '≤ 48 hours',
    marketsKey: 'Markets',
    marketTitle: (country) => `Advertising for betting operators in ${country}`,
    nameLabel: 'Name',
    namePh: 'What’s your name',
    emailLabel: 'Email',
    emailPh: 'you@email.com',
    companyLabel: 'Company / Operator',
    companyPh: 'Operator name',
    messageLabel: 'Message',
    messagePh: 'Market, vertical, what you need to solve',
    foot: 'By submitting you accept our privacy policy. No spam, no automatic newsletters.',
    sending: 'Sending…',
    send: 'Send',
    toastError: 'We couldn’t send it. Write to carlos.camargo@snackandsoda.co or via WhatsApp.',
    toastSent: 'Received. We reply within 48h.',
  },
};

export default function Contact() {
  const lang = useLang();
  const t = COPY[lang];
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);
    setSending(true);
    let result: SubmitStatus = 'error';
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams([
          ['form-name', 'contact'],
          ...Array.from(data.entries()).map(([k, v]) => [k, v as string]),
        ]).toString(),
      });
      if (res.ok) result = 'sent';
    } catch (_) {
      // network failure: fall through to the error toast
    }
    setSending(false);
    setStatus(result);
    // Keep what the visitor typed when the submission failed, so they can retry or copy it.
    if (result === 'sent') form.reset();
    setTimeout(() => setStatus('idle'), TOAST_MS[result]);
  };

  return (
    <section id="contacto" className="section contact">
      <div className="contact-bear" aria-hidden="true">
        <img src="/bear-mascot.jpeg" alt="" />
        <span className="contact-bear-tag">
          <span className="dot" />
          {t.bearTag}
        </span>
      </div>

      <div className="contact-grid">
        <div className="contact-left reveal">
          <div className="contact-eyebrow">{t.eyebrow}</div>
          <h2 className="contact-headline">{t.headline}</h2>
          <p className="contact-body">{t.body}</p>
          <div className="contact-meta">
            <div>
              <div className="key">{t.emailKey}</div>
              <div className="val">carlos.camargo@snackandsoda.co</div>
              <div className="val">andres.rodriguez@snackandsoda.co</div>
            </div>
            <div>
              <div className="key">{t.siteKey}</div>
              <div className="val">snackandsoda.co</div>
            </div>
            <div>
              <div className="key">{t.whatsappKey}</div>
              <div className="val">
                <a href="https://wa.me/573214919005" target="_blank" rel="noopener" style={{ color: 'inherit', textDecoration: 'underline' }}>
                  +57 321 491 9005
                </a>
              </div>
            </div>
            <div>
              <div className="key">{t.responseKey}</div>
              <div className="val">{t.responseVal}</div>
            </div>
            <div>
              <div className="key">{t.marketsKey}</div>
              <div className="val contact-markets">
                {MARKETS.map((m, i) => (
                  <span key={m.slug}>
                    {i > 0 && ' · '}
                    <a href={marketPath(m.slug, lang)} title={t.marketTitle(m.country[lang])}>{m.countryCode}</a>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <form className="contact-right reveal delay-1" name="contact" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={onSubmit}>
          <input type="hidden" name="form-name" value="contact" />
          <input type="text" name="bot-field" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
          <div className="form-stack">
            <div className="form-row">
              <label htmlFor="name"><span>{t.nameLabel}</span><span className="num">01</span></label>
              <input id="name" name="name" type="text" required placeholder={t.namePh} />
            </div>
            <div className="form-row">
              <label htmlFor="email"><span>{t.emailLabel}</span><span className="num">02</span></label>
              <input id="email" name="email" type="email" required placeholder={t.emailPh} />
            </div>
            <div className="form-row">
              <label htmlFor="company"><span>{t.companyLabel}</span><span className="num">03</span></label>
              <input id="company" name="company" type="text" required placeholder={t.companyPh} />
            </div>
            <div className="form-row">
              <label htmlFor="message"><span>{t.messageLabel}</span><span className="num">04</span></label>
              <textarea id="message" name="message" rows={3} placeholder={t.messagePh} />
            </div>
          </div>
          <div className="form-actions">
            <p className="form-foot">{t.foot}</p>
            <button className="form-submit" type="submit" disabled={sending}>
              {sending ? t.sending : <> {t.send} <span className="arrow">→</span></>}
            </button>
          </div>
        </form>
      </div>

      <div className="contact-close" aria-hidden="true">
        <img src="/logo-snack-and-soda-black.png" alt="" />
      </div>

      <div className={`toast ${status !== 'idle' ? 'show' : ''} ${status === 'error' ? 'error' : ''}`} role="status" aria-live="polite">
        <span className="toast-dot">●</span>
        {status === 'error' ? t.toastError : t.toastSent}
      </div>
    </section>
  );
}
