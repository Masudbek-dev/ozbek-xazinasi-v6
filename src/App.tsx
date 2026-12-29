import { useEffect, useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { HistoryPage } from './pages/HistoryPage';
import { MapsPage } from './pages/MapsPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { AuthorPage } from './pages/AuthorPage';
import { AdminPage } from './pages/AdminPage';

const ROUTE_ALIASES: Record<string, string> = {
  library: 'kutubxona',
  history: 'tarix',
  maps: 'xaritalar',
  articles: 'maqolalar',
  author: 'muallif',
};

function parseHashLocation(): { path: string; query: URLSearchParams } {
  const rawHash = window.location.hash.replace(/^#/, '');
  // Ignore plain in-page anchors (e.g., V5 skip link #main or #main-content)
  const isRouteHash = rawHash.startsWith('/');
  const source = isRouteHash
    ? rawHash
    : `${window.location.pathname || '/'}${window.location.search || ''}`;
  const [pathPart, queryPart] = source.split('?');
  const rawSegments = (pathPart || '').split('/').filter(Boolean);
  if (rawSegments.length > 0 && ROUTE_ALIASES[rawSegments[0]]) {
    rawSegments[0] = ROUTE_ALIASES[rawSegments[0]];
  }
  const cleanPath = rawSegments.length === 0 ? '/' : `/${rawSegments.join('/')}`;
  return {
    path: cleanPath,
    query: new URLSearchParams(queryPart || ''),
  };
}

function AppShell() {
  const [loc, setLoc] = useState(parseHashLocation);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setLoc(parseHashLocation());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Cmd/Ctrl+K search shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = (hashPath: string) => {
    const normalized = hashPath.startsWith('/') ? hashPath : `/${hashPath}`;
    window.location.hash = `#${normalized}`;
    setLoc(parseHashLocation());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const segments = loc.path.split('/').filter(Boolean);
  const primary = segments[0] || '';
  const slug = segments[1];
  const initialEraSlug = loc.query.get('era') || undefined;
  const initialMapSlug = loc.query.get('map') || undefined;
  const savedOnly = loc.query.get('saved') === '1';

  let content = <HomePage onNavigate={navigate} onOpenSearch={() => setSearchOpen(true)} />;
  if (primary === 'kutubxona') {
    content = <LibraryPage selectedSlug={slug} initialSavedOnly={savedOnly} onNavigate={navigate} />;
  } else if (primary === 'tarix') {
    content = <HistoryPage selectedFigureSlug={slug} initialEraSlug={initialEraSlug} onNavigate={navigate} />;
  } else if (primary === 'xaritalar') {
    content = <MapsPage initialMapSlug={initialMapSlug} />;
  } else if (primary === 'maqolalar') {
    content = <ArticlesPage selectedSlug={slug} onNavigate={navigate} />;
  } else if (primary === 'muallif') {
    content = <AuthorPage onNavigate={navigate} />;
  } else if (primary === 'admin') {
    content = <AdminPage />;
  }

  const skipLabels: Record<string, string> = {
    uz: 'Asosiy mazmunga o‘tish',
    ru: 'Перейти к основному содержанию',
    en: 'Skip to main content',
    tg: 'Guzarish ba mazmuni asosī',
  };
  const { language } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#142033] dark:bg-[#071120] dark:text-[#F1EDE4] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#0E274E] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {skipLabels[language] || skipLabels.uz}
      </a>
      <Navbar
        currentPath={loc.path}
        onNavigate={navigate}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <main id="main-content" className="flex-1">
        {content}
      </main>
      <Footer onNavigate={navigate} />
      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
