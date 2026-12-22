import App from './App';
import LangBanner from './components/LangBanner';
import CaseStudyPage from './pages/CaseStudyPage';
import ArticlePage from './pages/ArticlePage';
import BlogIndexPage from './pages/BlogIndexPage';
import ServicesPage from './pages/ServicesPage';
import CasesIndexPage from './pages/CasesIndexPage';
import MarketPage from './pages/MarketPage';
import MarketsIndexPage from './pages/MarketsIndexPage';
import { LangProvider } from './i18n';
import { resolveRoute, pathInLang } from './routes';

interface RootProps {
  path: string;
}

// Static sites only need path-based dispatch: every route is prerendered
// to its own index.html and navigation between pages is a full page load.
export default function Root({ path }: RootProps) {
  const route = resolveRoute(path);

  let page;
  if (route.kind === 'services') page = <ServicesPage />;
  else if (route.kind === 'blog') page = <BlogIndexPage />;
  else if (route.kind === 'article') page = <ArticlePage article={route.article} />;
  else if (route.kind === 'case') page = <CaseStudyPage study={route.study} />;
  else if (route.kind === 'cases') page = <CasesIndexPage />;
  else if (route.kind === 'market') page = <MarketPage market={route.market} />;
  else if (route.kind === 'markets') page = <MarketsIndexPage />;
  else page = <App />;

  const altLang = route.lang === 'es' ? 'en' : 'es';
  const altPath = pathInLang(route, altLang);

  return (
    <LangProvider lang={route.lang} altPath={altPath}>
      {page}
      <LangBanner altHref={altPath} />
    </LangProvider>
  );
}
