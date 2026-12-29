import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Clock, Compass, FileText, Search, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

interface SearchResult {
  id: string;
  group: 'book' | 'figure' | 'era' | 'article' | 'city';
  title: string;
  subtitle: string;
  route: string;
}

export function GlobalSearchModal({ open, onClose, onNavigate }: GlobalSearchModalProps) {
  const { db, lt, larr, t, language } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const list: SearchResult[] = [];

    for (const book of db.books) {
      const displayTitle = book.titleLocalized ? lt(book.titleLocalized) : book.title;
      const displayYear = book.yearLocalized ? lt(book.yearLocalized) : book.year;
      if (
        !q ||
        displayTitle.toLowerCase().includes(q) ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        lt(book.description).toLowerCase().includes(q)
      ) {
        list.push({
          id: `b-${book.id}`,
          group: 'book',
          title: displayTitle,
          subtitle: `${book.author} · ${displayYear}`,
          route: `/kutubxona/${book.slug}`,
        });
      }
    }

    for (const fig of db.historical_figures) {
      const birth = lt(fig.birthPlace);
      const figTitle = lt(fig.title);
      const bio = lt(fig.biography);
      if (
        !q ||
        fig.name.toLowerCase().includes(q) ||
        figTitle.toLowerCase().includes(q) ||
        birth.toLowerCase().includes(q) ||
        bio.toLowerCase().includes(q)
      ) {
        list.push({
          id: `f-${fig.id}`,
          group: 'figure',
          title: fig.name,
          subtitle: `${fig.yearsLocalized ? lt(fig.yearsLocalized) : fig.years} · ${birth}`,
          route: `/tarix/${fig.slug}`,
        });
      }
    }

    for (const art of db.articles) {
      const artTitle = lt(art.title);
      const artExcerpt = lt(art.excerpt);
      const artTags = larr(art.tags);
      if (
        !q ||
        artTitle.toLowerCase().includes(q) ||
        artExcerpt.toLowerCase().includes(q) ||
        artTags.some((tag) => tag.toLowerCase().includes(q)) ||
        larr(art.content).some((p) => p.toLowerCase().includes(q))
      ) {
        list.push({
          id: `a-${art.id}`,
          group: 'article',
          title: artTitle,
          subtitle: `${art.publishedAt} · ${lt(art.readTime)}`,
          route: `/maqolalar/${art.slug}`,
        });
      }
    }

    for (const era of db.historical_eras) {
      const eraTitle = lt(era.title);
      const eraSummary = lt(era.summary);
      const eraPeriod = era.periodLocalized ? lt(era.periodLocalized) : era.period;
      if (
        !q ||
        eraTitle.toLowerCase().includes(q) ||
        eraSummary.toLowerCase().includes(q) ||
        lt(era.details).toLowerCase().includes(q) ||
        larr(era.keyCities).some((c) => c.toLowerCase().includes(q)) ||
        eraPeriod.toLowerCase().includes(q)
      ) {
        list.push({
          id: `e-${era.id}`,
          group: 'era',
          title: eraTitle,
          subtitle: eraPeriod,
          route: `/tarix?era=${era.slug}`,
        });
      }
    }

    if (q) {
      for (const map of db.historical_maps) {
        for (const marker of map.markers) {
          const mkName = lt(marker.name);
          const mkDesc = lt(marker.description);
          const mkNote = lt(marker.periodNote);
          if (
            mkName.toLowerCase().includes(q) ||
            mkDesc.toLowerCase().includes(q) ||
            mkNote.toLowerCase().includes(q)
          ) {
            list.push({
              id: `m-${marker.id}`,
              group: 'city',
              title: mkName,
              subtitle: `${lt(map.title)} · ${mkNote}`,
              route: `/xaritalar?map=${map.slug}`,
            });
          }
        }
      }
    }

    return q ? list.slice(0, 14) : list.slice(0, 8);
  }, [db, query, lt, larr]);

  if (!open) return null;

  const groupMeta: Record<SearchResult['group'], { label: string; Icon: typeof BookOpen }> = {
    book: { label: t('nav.library'), Icon: BookOpen },
    figure: { label: t('history.tabFigures'), Icon: User },
    era: { label: t('history.tabEras'), Icon: Clock },
    article: { label: t('nav.articles'), Icon: FileText },
    city: { label: t('maps.title'), Icon: Compass },
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('search.globalLabel')}
    >
      <div
        className="fixed inset-0 bg-[#071120]/55 backdrop-blur-[3px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DFD8C8] dark:border-[#1E314F] bg-[#FAF8F4] dark:bg-[#0B1B34] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#E6E0D3] dark:border-[#1A2D49] px-5 h-14">
          <Search className="w-4 h-4 text-[#647187] dark:text-[#8E9EB5] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full bg-transparent text-sm sm:text-[15px] text-[#0E274E] dark:text-[#F6F1E7] placeholder:text-[#7B879B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t('nav.close')}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5A677D] hover:bg-[#EFEADF] dark:text-[#A4B2C6] dark:hover:bg-[#13294B] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-serif text-xl text-[#0E274E] dark:text-[#F6F1E7]">
                {t('search.emptyTitle')}
              </p>
              <p className="text-xs text-[#647187] dark:text-[#8E9EB5]">
                {t('search.emptyHint')}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#EDE8DD] dark:divide-[#152844]">
              {results.map((item) => {
                const { Icon, label } = groupMeta[item.group];
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate(item.route);
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-4 px-3 py-3 text-left rounded-lg hover:bg-[#F1ECE2] dark:hover:bg-[#122645] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <Icon className="w-4 h-4 mt-1 text-[#99762C] dark:text-[#C8A555] shrink-0" />
                        <div className="min-w-0">
                          <p className="font-serif text-lg leading-snug text-[#0E274E] dark:text-[#F6F1E7] truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#647187] dark:text-[#98A7BE] truncate tabular-nums">
                            {label} · {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#647187] opacity-60 group-hover:opacity-100 shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E6E0D3] dark:border-[#1A2D49] bg-[#F4F0E7]/70 dark:bg-[#081529] px-5 py-2.5 text-[11px] text-[#647187] dark:text-[#8E9EB5]">
          <span>Esc — {t('nav.close')} · {language.toUpperCase()}</span>
          <span className="font-mono tabular-nums">{results.length}</span>
        </div>
      </div>
    </div>
  );
}
