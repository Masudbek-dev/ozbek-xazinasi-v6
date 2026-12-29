import { useStore } from '../context/StoreContext';
import { GeometricMark } from './GeometricMark';

export function Footer({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { db, t, lt } = useStore();

  const links = [
    { path: '/', label: t('nav.home') },
    { path: '/kutubxona', label: t('nav.library') },
    { path: '/tarix', label: t('nav.history') },
    { path: '/xaritalar', label: t('nav.maps') },
    { path: '/maqolalar', label: t('nav.articles') },
    { path: '/muallif', label: t('nav.author') },
    { path: '/admin', label: t('nav.admin') },
  ];

  return (
    <footer className="mt-24 border-t border-[#E6E0D3] dark:border-[#1A2D49] bg-[#F4F0E7]/65 dark:bg-[#060E1B]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#0E274E] dark:text-[#DFC787]">
              <GeometricMark className="w-5 h-5" />
              <span className="font-serif text-xl font-semibold tracking-[0.06em]">
                {db.site_settings.siteName}
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4B586E] dark:text-[#A4B2C6]">
              {lt(db.site_settings.tagline)}
            </p>
          </div>

          <div className="md:col-span-6 flex flex-wrap gap-x-8 gap-y-3 md:justify-end content-start">
            {links.map((link) => (
              <a
                key={link.path}
                href={`#${link.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.path);
                }}
                className="text-sm text-[#435169] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F4EFE4] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E2DCD0] dark:border-[#162742] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#647187] dark:text-[#8A99B0]">
          <p>© {new Date().getFullYear()} {t('footer.rights')}</p>
          <p>{db.site_settings.founderName} · {lt(db.site_settings.contactNote)}</p>
        </div>
      </div>
    </footer>
  );
}
