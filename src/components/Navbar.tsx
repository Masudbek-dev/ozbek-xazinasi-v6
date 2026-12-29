import { useEffect } from 'react';
import { Bookmark, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LanguageCode } from '../types/heritage';
import { GeometricMark } from './GeometricMark';

interface NavbarProps {
  currentPath: string;
  onNavigate: (hashPath: string) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  onOpenSearch: () => void;
}

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'uz', label: 'O‘zbekcha' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
  { code: 'tg', label: 'Tojikī (Lotin)' },
];

export function Navbar({ currentPath, onNavigate, menuOpen, setMenuOpen, onOpenSearch }: NavbarProps) {
  const { db, language, setLanguage, theme, toggleTheme, t, savedIds } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setMenuOpen]);

  const primaryLinks = [
    { path: '/kutubxona', label: t('nav.library') },
    { path: '/tarix', label: t('nav.history') },
    { path: '/xaritalar', label: t('nav.maps') },
    { path: '/maqolalar', label: t('nav.articles') },
    { path: '/muallif', label: t('nav.author') },
  ];

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/' || currentPath === '';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E6E0D3] dark:border-[#1A2D49] bg-[#FAF8F4]/92 dark:bg-[#071120]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="font-serif text-[21px] sm:text-[23px] font-semibold tracking-[0.06em] text-[#0E274E] dark:text-[#F4EFE4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#193D75] dark:focus-visible:ring-[#C8A555] rounded-sm"
          >
            {db.site_settings.siteName}
          </a>

          {/* Zone 2: 5 single-line concise text links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {primaryLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <a
                  key={link.path}
                  href={`#${link.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.path);
                  }}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-[#0E274E] dark:text-[#DFC787]'
                      : 'text-[#4B586E] hover:text-[#0E274E] dark:text-[#AAB6C9] dark:hover:text-[#F4EFE4]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#0E274E] dark:bg-[#C8A555]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 3-line Hamburger Menu Control */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#DCD5C6] dark:border-[#23395B] px-3.5 text-sm font-medium text-[#0E274E] dark:text-[#F1EDE4] hover:bg-[#F1ECE2] dark:hover:bg-[#10213A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#193D75] dark:focus-visible:ring-[#C8A555]"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('nav.menu')}</span>
          </button>
        </div>
      </header>

      {/* Slide-over editorial menu drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={t('nav.menu')}>
          <div
            className="fixed inset-0 bg-[#071120]/45 backdrop-blur-[2px] transition-opacity"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between bg-[#FAF8F4] dark:bg-[#0B1B34] border-l border-[#E6E0D3] dark:border-[#1E314F] px-7 py-6 shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E6E0D3] dark:border-[#1E314F]">
                <div className="flex items-center gap-2.5 text-[#0E274E] dark:text-[#DFC787]">
                  <GeometricMark className="w-5 h-5" />
                  <span className="font-serif text-lg font-semibold tracking-[0.06em]">
                    {db.site_settings.siteName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t('nav.close')}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#4B586E] hover:bg-[#EFEADF] dark:text-[#B9C4D6] dark:hover:bg-[#13294B] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenSearch();
                }}
                className="mt-5 flex h-11 w-full items-center justify-between rounded-lg border border-[#DCD5C6] dark:border-[#23395B] bg-white dark:bg-[#0D1E38] px-3.5 text-sm text-[#4B586E] dark:text-[#AEBBD0] hover:border-[#193D75] dark:hover:border-[#C8A555] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  {t('search.globalLabel')}
                </span>
              </button>

              {savedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate('/kutubxona?saved=1');
                  }}
                  className="mt-2.5 flex h-10 w-full items-center justify-between rounded-lg px-3.5 text-xs font-medium text-[#0E274E] dark:text-[#DFC787] bg-[#F1ECE2] dark:bg-[#122645] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Bookmark className="w-3.5 h-3.5" />
                    {t('saved.title')}
                  </span>
                  <span className="font-mono tabular-nums">{savedIds.length}</span>
                </button>
              )}

              <nav className="mt-5 flex flex-col divide-y divide-[#EDE8DD] dark:divide-[#172A46]" aria-label="Full navigation">
                {[
                  { path: '/', label: t('nav.home') },
                  ...primaryLinks,
                  { path: '/admin', label: t('nav.admin') },
                ].map((item) => {
                  const active = isActive(item.path);
                  return (
                    <a
                      key={item.path}
                      href={`#${item.path}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setMenuOpen(false);
                        onNavigate(item.path);
                      }}
                      className={`py-3.5 font-serif text-2xl transition-colors flex items-center justify-between ${
                        active
                          ? 'text-[#0E274E] dark:text-[#DFC787] font-semibold'
                          : 'text-[#314059] hover:text-[#0E274E] dark:text-[#CED6E2] dark:hover:text-[#F4EFE4]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <GeometricMark className="w-4 h-4 text-[#B48F3E] dark:text-[#C8A555]" />}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Theme & Language Preferences */}
            <div className="mt-8 space-y-6 pt-6 border-t border-[#E6E0D3] dark:border-[#1E314F]">
              <div>
                <p className="text-xs font-medium text-[#5A677D] dark:text-[#98A7BE] mb-2.5">
                  {t('nav.language')}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => setLanguage(lang.code)}
                      className={`h-10 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        language === lang.code
                          ? 'border-[#0E274E] bg-[#0E274E] text-[#FAF8F4] dark:border-[#C8A555] dark:bg-[#C8A555] dark:text-[#081529]'
                          : 'border-[#DCD5C6] dark:border-[#23395B] text-[#2A3950] dark:text-[#CBD4E1] hover:bg-[#F0EBE1] dark:hover:bg-[#13294B]'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#5A677D] dark:text-[#98A7BE] mb-2.5">
                  {t('nav.theme')}
                </p>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex h-11 w-full items-center justify-between rounded-lg border border-[#DCD5C6] dark:border-[#23395B] px-4 text-sm font-medium text-[#142033] dark:text-[#F1EDE4] hover:bg-[#F0EBE1] dark:hover:bg-[#13294B] transition-colors cursor-pointer"
                >
                  <span>{theme === 'light' ? t('nav.light') : t('nav.dark')}</span>
                  {theme === 'light' ? (
                    <Moon className="h-4 w-4 text-[#193D75]" />
                  ) : (
                    <Sun className="h-4 w-4 text-[#DFC787]" />
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
