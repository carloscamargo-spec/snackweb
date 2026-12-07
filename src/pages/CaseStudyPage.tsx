import { useState } from 'react';
import type { ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import BearMascot from '../components/BearMascot';
import PageHero from '../components/PageHero';
import { CASE_STUDIES } from '../data/caseStudies';
import { casePath, casesPath, homePath } from '../routes';
import { useLang } from '../i18n';
import type { Lang } from '../i18n';
import type { CaseStudy } from '../types';

interface CaseStudyPageProps {
  study: CaseStudy;
}

const pad = (n: number): string => String(n).padStart(2, '0');

interface PageCopy {
  crumbHome: string;
  crumbCases: string;
  challenge: { label: string; title: [string, string] };
  idea: { label: string; title: [string, string] };
  execution: { label: string; title: [string, string] };
  results: { label: string; title: [string, string] };
  awards: { label: string; title: [string, string] };
  videosLabel: string;
  videosTitle: JSX.Element;
  videosAria: string;
  ctaLabel: string;
  ctaTitle: JSX.Element;
  ctaBtn: string;
  moreLabel: string;
  moreAria: string;
}

const COPY: Record<Lang, PageCopy> = {
  es: {
    crumbHome: 'Inicio',
    crumbCases: 'Casos',
    challenge: { label: 'El reto', title: ['el', 'reto.'] },
    idea: { label: 'La idea', title: ['la', 'idea.'] },
    execution: { label: 'La ejecución', title: ['la', 'ejecución.'] },
    results: { label: 'Resultados', title: ['los', 'resultados.'] },
    awards: { label: 'Reconocimientos', title: ['en la', 'vitrina.'] },
    videosLabel: 'Videos',
    videosTitle: <>la campaña <em>en video.</em></>,
    videosAria: 'Videos de la campaña',
    ctaLabel: '07 — Hablemos',
    ctaTitle: <>¿tu marca es el <em>próximo caso?</em></>,
    ctaBtn: 'Hablemos',
    moreLabel: 'Más casos',
    moreAria: 'Más casos',
  },
  en: {
    crumbHome: 'Home',
    crumbCases: 'Case studies',
    challenge: { label: 'The challenge', title: ['the', 'challenge.'] },
    idea: { label: 'The idea', title: ['the', 'idea.'] },
    execution: { label: 'The execution', title: ['the', 'execution.'] },
    results: { label: 'Results', title: ['the', 'results.'] },
    awards: { label: 'Recognition', title: ['in the', 'trophy case.'] },
    videosLabel: 'Videos',
    videosTitle: <>the campaign <em>on video.</em></>,
    videosAria: 'Campaign videos',
    ctaLabel: '07 — Let’s talk',
    ctaTitle: <>is your brand the <em>next case?</em></>,
    ctaBtn: 'Let’s talk',
    moreLabel: 'More cases',
    moreAria: 'More cases',
  },
};

interface CaseSectionProps {
  num: number;
  label: string;
  title: [string, string];
  children: ReactNode;
}

function CaseSection({ num, label, title, children }: CaseSectionProps) {
  return (
    <section className="section page-case-section">
      <div className="section-head">
        <div className="label reveal">
          <span className="num">{pad(num)}</span>
          <span>{label}</span>
        </div>
        <h2 className="title page-case-title reveal delay-1">
          {title[0]} <em>{title[1]}</em>
        </h2>
      </div>
      <div className="page-case-text reveal delay-2">{children}</div>
    </section>
  );
}

export default function CaseStudyPage({ study }: CaseStudyPageProps) {
  useReveal();
  const lang = useLang();
  const t = COPY[lang];
  const [videoIdx, setVideoIdx] = useState(0);
  const video = study.videos[videoIdx];
  const others = CASE_STUDIES.filter((c) => c.slug !== study.slug);
  let n = 0;

  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/bear-beach.webp"
          imagePosition="center 35%"
          crumbs={[
            { label: t.crumbHome, href: homePath(lang) },
            { label: t.crumbCases, href: casesPath(lang) },
            { label: study.shortTitle[lang] },
          ]}
          label={<><span className="num">CASE</span><span>{study.client}</span></>}
          title={<>{study.displayTitle[lang][0]} <em>{study.displayTitle[lang][1]}</em></>}
          tagline={study.summary[lang]}
          meta={[study.market, study.years, study.category[lang]]}
        />

        <CaseSection num={++n} label={t.challenge.label} title={t.challenge.title}>
          <p>{study.challenge[lang]}</p>
        </CaseSection>

        <CaseSection num={++n} label={t.idea.label} title={t.idea.title}>
          <p>{study.idea[lang]}</p>
        </CaseSection>

        <CaseSection num={++n} label={t.execution.label} title={t.execution.title}>
          <ul>
            {study.execution[lang].map((item) => <li key={item}>{item}</li>)}
          </ul>
        </CaseSection>

        {study.results.length > 0 && (
          <CaseSection num={++n} label={t.results.label} title={t.results.title}>
            <dl className="page-case-results">
              {study.results.map((r) => (
                <div key={r.label}><dt>{r.value}</dt><dd>{r.label}</dd></div>
              ))}
            </dl>
          </CaseSection>
        )}

        {study.awards && study.awards[lang].length > 0 && (
          <CaseSection num={++n} label={t.awards.label} title={t.awards.title}>
            <ul>
              {study.awards[lang].map((a) => <li key={a}>{a}</li>)}
            </ul>
          </CaseSection>
        )}

        <section className="section cases" aria-label={t.videosAria}>
          <div className="section-head">
            <div className="label reveal">
              <span className="num">{pad(++n)}</span>
              <span>{t.videosLabel}</span>
            </div>
            <h2 className="title reveal delay-1">{t.videosTitle}</h2>
          </div>

          <div className="cases-track-wrap">
            <div className="cases-stage" key={video.id}>
              <iframe
                src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
                title={video.name}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          {study.videos.length > 1 && (
            <div className="cases-list">
              {study.videos.map((v, i) => (
                <button
                  key={v.id}
                  type="button"
                  className={`item ${i === videoIdx ? 'active' : ''}`}
                  onClick={() => setVideoIdx(i)}
                  aria-pressed={i === videoIdx}
                >
                  <div className="thumb">
                    <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" />
                    <span className="play" aria-hidden="true">▶</span>
                    <span className="case-num">{pad(i + 1)}</span>
                  </div>
                  <div className="num">VIDEO / {pad(i + 1)}</div>
                  <div className="ttl">{v.name}</div>
                  <div className="meta">{v.uploadDate.slice(0, 4)}</div>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="page-cta">
          <div className="page-cta-label">{t.ctaLabel}</div>
          <p className="page-cta-title">{t.ctaTitle}</p>
          <a className="form-submit" href={`${homePath(lang)}#contacto`}>{t.ctaBtn} <span className="arrow">→</span></a>
        </section>

        <section className="section page-more" aria-label={t.moreAria}>
          <div className="section-head">
            <div className="label">
              <span className="num">+</span>
              <span>{t.moreLabel}</span>
            </div>
          </div>
          <ul className="page-more-list">
            {others.map((c) => (
              <li key={c.slug}>
                <a href={casePath(c.slug, lang)}>
                  <span className="page-more-client">{c.client}</span>
                  <span className="page-more-title">{c.displayTitle[lang][0]} <em>{c.displayTitle[lang][1]}</em></span>
                  <span className="page-more-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
      <BearMascot />
    </>
  );
}
