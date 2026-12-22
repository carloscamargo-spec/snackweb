import { useReveal } from '../hooks/useReveal';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import { formatDate } from '../data/articles';
import type { Article } from '../data/articles';
import { blogPath, homePath } from '../routes';
import { useLang } from '../i18n';

const COPY = {
  es: {
    home: 'Inicio', label: 'Artículo', read: 'min de lectura', sources: 'Fuentes',
    about: 'Snack & Soda es una agencia de contenido que trabaja con operadores de apuestas y entretenimiento en Latinoamérica.',
    cta: <>¿hablamos de <em>entretenimiento?</em></>, ctaLabel: 'Hablemos', btn: 'Hablemos',
  },
  en: {
    home: 'Home', label: 'Article', read: 'min read', sources: 'Sources',
    about: 'Snack & Soda is a content agency that works with betting and entertainment operators in Latin America.',
    cta: <>shall we talk <em>entertainment?</em></>, ctaLabel: 'Let’s talk', btn: 'Let’s talk',
  },
};

export default function ArticlePage({ article }: { article: Article }) {
  useReveal();
  const lang = useLang();
  const t = COPY[lang];
  const [plain, highlight] = article.displayTitle[lang];

  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/bear-parachute.webp"
          imagePosition="center 30%"
          crumbs={[{ label: t.home, href: homePath(lang) }, { label: 'Blog', href: blogPath(lang) }, { label: t.label }]}
          label={<><span className="num">S&amp;S</span><span>Blog</span></>}
          title={<>{plain} <em>{highlight}</em></>}
          tagline={article.dek[lang]}
          meta={['Snack & Soda', formatDate(article.published, lang), `${article.readMin} ${t.read}`]}
        />
        <article className="article-body">
          {article.body[lang]}
          <p className="article-about">{t.about}</p>
          <h3>{t.sources}</h3>
          <ul className="article-sources">
            {article.sources.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener">{s.label[lang]}</a></li>
            ))}
          </ul>
        </article>
        <section className="page-cta">
          <div className="page-cta-label">{t.ctaLabel}</div>
          <p className="page-cta-title">{t.cta}</p>
          <a className="form-submit" href={`${homePath(lang)}#contacto`}>{t.btn} <span className="arrow">→</span></a>
        </section>
      </main>
      <Footer />
    </>
  );
}
