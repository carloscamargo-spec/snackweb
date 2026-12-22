import { useReveal } from '../hooks/useReveal';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';
import ShareLinks from '../components/ShareLinks';
import { formatDate } from '../data/articles';
import type { Article } from '../data/articles';
import { SITE_URL, articlePath, blogPath, homePath } from '../routes';
import { useLang } from '../i18n';

const COPY = {
  es: {
    home: 'Inicio', label: 'Artículo', read: 'min de lectura', sources: 'Fuentes',
    about: 'Snack & Soda es una agencia de contenido que trabaja con operadores de apuestas y entretenimiento en Latinoamérica.',
  },
  en: {
    home: 'Home', label: 'Article', read: 'min read', sources: 'Sources',
    about: 'Snack & Soda is a content agency that works with betting and entertainment operators in Latin America.',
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
      <main className="theme-blue">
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
          <ShareLinks url={`${SITE_URL}${articlePath(article.slug, lang)}`} title={article.title[lang]} />
          <p className="article-about">{t.about}</p>
          <h3>{t.sources}</h3>
          <ul className="article-sources">
            {article.sources.map((s) => (
              <li key={s.href}><a href={s.href} target="_blank" rel="noopener">{s.label[lang]}</a></li>
            ))}
          </ul>
        </article>
        <div className="light-leak" aria-hidden="true" />
      </main>
      <Footer />
    </>
  );
}
