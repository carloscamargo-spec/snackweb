import { useReveal } from '../hooks/useReveal';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import BearMascot from '../components/BearMascot';
import PageHero from '../components/PageHero';
import { ARTICLES, formatDate } from '../data/articles';
import { articlePath, homePath } from '../routes';
import { useLang } from '../i18n';

const COPY = {
  es: { home: 'Inicio', title: <>ideas para una industria <em>que juega.</em></>, tagline: 'Apuestas, gaming y entretenimiento en Latinoamérica, mirados desde la gente que juega.' },
  en: { home: 'Home', title: <>ideas for an industry <em>that plays.</em></>, tagline: 'Betting, gaming and entertainment in Latin America, seen from the side of the people who play.' },
};

export default function BlogIndexPage() {
  useReveal();
  const lang = useLang();
  const t = COPY[lang];

  return (
    <>
      <Nav />
      <main className="theme-blue">
        <PageHero
          image="/bear-parachute.webp"
          imagePosition="center 30%"
          crumbs={[{ label: t.home, href: homePath(lang) }, { label: 'Blog' }]}
          label={<><span className="num">S&amp;S</span><span>Blog</span></>}
          title={t.title}
          tagline={t.tagline}
        />
        <section className="section page-more" aria-label="Blog">
          <ul className="page-more-list">
            {ARTICLES.map((a) => (
              <li key={a.slug}>
                <a href={articlePath(a.slug, lang)}>
                  <span className="page-more-client">{formatDate(a.published, lang)}</span>
                  <span className="page-more-title">{a.displayTitle[lang][0]} <em>{a.displayTitle[lang][1]}</em></span>
                  <span className="page-more-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <div className="light-leak" aria-hidden="true" />
      </main>
      <Footer />
      <BearMascot />
    </>
  );
}
