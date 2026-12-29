import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, ExternalLink, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BookCover } from '../components/BookCover';

export function LibraryPage({
  selectedSlug,
  initialSavedOnly = false,
  onNavigate,
}: {
  selectedSlug?: string;
  initialSavedOnly?: boolean;
  onNavigate: (path: string) => void;
}) {
  const { db, t, lt, isSaved, toggleSaved } = useStore();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [savedOnly, setSavedOnly] = useState(initialSavedOnly);

  useEffect(() => {
    setSavedOnly(initialSavedOnly);
  }, [initialSavedOnly]);

  const bookCategories = db.categories.filter((c) => c.scope === 'book');

  const getCategoryLabel = (slug: string) => {
    const found = db.categories.find((c) => c.slug === slug);
    return found ? lt(found.label) : slug;
  };

  const getSourceDistinction = (categorySlug: string) => {
    if (categorySlug === 'birlamchi-manba' || categorySlug === 'xotira-va-nasr') {
      return t('library.primaryDistinction');
    }
    return t('library.fictionDistinction');
  };

  const selectedBook = selectedSlug
    ? db.books.find((b) => b.slug === selectedSlug)
    : undefined;

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.books.filter((book) => {
      const savedMatch = !savedOnly || isSaved(`book:${book.slug}`);
      const catMatch = activeCategory === 'all' || book.categorySlug === activeCategory;
      const displayTitle = book.titleLocalized ? lt(book.titleLocalized) : book.title;
      const qMatch =
        !q ||
        displayTitle.toLowerCase().includes(q) ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        lt(book.description).toLowerCase().includes(q);
      return savedMatch && catMatch && qMatch;
    });
  }, [db.books, query, activeCategory, savedOnly, isSaved, lt]);

  if (selectedBook) {
    const saved = isSaved(`book:${selectedBook.slug}`);
    const displayTitle = selectedBook.titleLocalized ? lt(selectedBook.titleLocalized) : selectedBook.title;
    const displayYear = selectedBook.yearLocalized ? lt(selectedBook.yearLocalized) : selectedBook.year;
    const relatedBooks = db.books
      .filter((b) => b.id !== selectedBook.id && b.categorySlug === selectedBook.categorySlug)
      .slice(0, 3);

    return (
      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-12">
        <button
          type="button"
          onClick={() => onNavigate('/kutubxona')}
          className="inline-flex items-center gap-2 text-sm text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#DFC787] mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('library.title')}</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="md:col-span-5 max-w-xs w-full mx-auto md:mx-0">
            <BookCover book={selectedBook} />
          </div>
          <div className="md:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
                {getCategoryLabel(selectedBook.categorySlug)} · {displayYear}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                {displayTitle}
              </h1>
              <p className="text-lg text-[#435169] dark:text-[#B9C5D6] font-serif italic">
                {selectedBook.author}
              </p>
            </div>

            <div className="h-px bg-[#E6E0D3] dark:bg-[#1A2D49]" />

            <p className="text-[16px] leading-[1.75] text-[#2F3D54] dark:text-[#CFD7E4]">
              {lt(selectedBook.description)}
            </p>

            <div className="rounded-lg bg-[#F4F0E7]/80 dark:bg-[#0B1B34] border border-[#E6E0D3] dark:border-[#1A2D49] p-4 text-xs leading-relaxed text-[#4B586E] dark:text-[#AEBBD0]">
              <span className="font-medium text-[#0E274E] dark:text-[#DFC787]">
                {t('library.sourceNoteTitle')}:{' '}
              </span>
              {selectedBook.sourceNote ? lt(selectedBook.sourceNote) : getSourceDistinction(selectedBook.categorySlug)}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href={selectedBook.readUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#0E274E] px-6 text-sm font-medium text-[#FAF8F4] hover:bg-[#193D75] dark:bg-[#C8A555] dark:text-[#071120] dark:hover:bg-[#DFC787] transition-colors whitespace-nowrap"
              >
                <span>{t('library.readExternal')}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => toggleSaved(`book:${selectedBook.slug}`)}
                className={`inline-flex h-12 items-center gap-2 rounded-lg border px-5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  saved
                    ? 'border-[#C8A555] bg-[#C8A555]/15 text-[#0E274E] dark:text-[#DFC787]'
                    : 'border-[#D4CCBC] dark:border-[#243B5E] text-[#2A3950] dark:text-[#E5E9F0] hover:bg-[#F1ECE2] dark:hover:bg-[#10213A]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? t('saved.remove') : t('saved.save')}</span>
              </button>
            </div>
          </div>
        </div>

        {relatedBooks.length > 0 && (
          <section className="mt-16 pt-10 border-t border-[#E6E0D3] dark:border-[#1A2D49]">
            <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7] mb-6">
              {t('library.relatedBooks')}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {relatedBooks.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => onNavigate(`/kutubxona/${book.slug}`)}
                  className="text-left group cursor-pointer"
                >
                  <BookCover book={book} className="max-w-[190px] group-hover:-translate-y-1" />
                  <p className="mt-3 font-serif text-lg text-[#0E274E] dark:text-[#F6F1E7]">
                    {book.titleLocalized ? lt(book.titleLocalized) : book.title}
                  </p>
                  <p className="text-xs text-[#647187] dark:text-[#98A7BE]">{book.author}</p>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16">
      <header className="max-w-3xl space-y-3 mb-10">
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
          {t('library.title')}
        </h1>
        <p className="text-base sm:text-lg text-[#4B586E] dark:text-[#AEBBD0] leading-relaxed">
          {t('library.subtitle')}
        </p>
      </header>

      {/* Search & Category Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#E6E0D3] dark:border-[#1A2D49]">
        <div className="relative w-full lg:max-w-sm">
          <Search className="w-4 h-4 text-[#647187] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('library.search')}
            className="h-11 w-full rounded-lg border border-[#DCD5C6] dark:border-[#23395B] bg-white dark:bg-[#0D1E38] pl-10 pr-4 text-sm text-[#142033] dark:text-[#F1EDE4] placeholder:text-[#7B879B] focus:border-[#193D75] dark:focus:border-[#C8A555] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFEADF] dark:bg-[#0F213C]">
          <button
            type="button"
            onClick={() => {
              setSavedOnly(false);
              setActiveCategory('all');
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              !savedOnly && activeCategory === 'all'
                ? 'bg-white text-[#0E274E] shadow-xs dark:bg-[#1E3A66] dark:text-[#F5EFE2]'
                : 'text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F5EFE2]'
            }`}
          >
            {t('library.allCategories')}
          </button>
          {bookCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSavedOnly(false);
                setActiveCategory(cat.slug);
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                !savedOnly && activeCategory === cat.slug
                  ? 'bg-white text-[#0E274E] shadow-xs dark:bg-[#1E3A66] dark:text-[#F5EFE2]'
                  : 'text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F5EFE2]'
              }`}
            >
              {lt(cat.label)}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              savedOnly
                ? 'bg-white text-[#0E274E] shadow-xs dark:bg-[#1E3A66] dark:text-[#DFC787]'
                : 'text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F5EFE2]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : ''}`} />
            <span>{t('library.savedOnly')}</span>
          </button>
        </div>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <p className="font-serif text-2xl text-[#0E274E] dark:text-[#F6F1E7]">
            {t('library.empty')}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
              setSavedOnly(false);
            }}
            className="text-sm font-medium text-[#193D75] dark:text-[#DFC787] underline cursor-pointer"
          >
            {t('library.clearFilters')}
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredBooks.map((book) => {
            const saved = isSaved(`book:${book.slug}`);
            const displayTitle = book.titleLocalized ? lt(book.titleLocalized) : book.title;
            const displayYear = book.yearLocalized ? lt(book.yearLocalized) : book.year;
            return (
              <article key={book.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onNavigate(`/kutubxona/${book.slug}`)}
                  className="text-left cursor-pointer"
                >
                  <BookCover book={book} className="group-hover:-translate-y-1" />
                </button>
                <div className="mt-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
                      {getCategoryLabel(book.categorySlug)} · {displayYear}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/kutubxona/${book.slug}`)}
                      className="text-left cursor-pointer"
                    >
                      <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                        {displayTitle}
                      </h2>
                    </button>
                    <p className="text-sm font-medium text-[#435169] dark:text-[#BAC6D8]">
                      {book.author}
                    </p>
                    <p className="text-sm leading-relaxed text-[#55637A] dark:text-[#9DAAC0] line-clamp-3">
                      {lt(book.description)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E6E0D3] dark:border-[#1A2D49] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/kutubxona/${book.slug}`)}
                        className="text-sm font-medium text-[#0E274E] dark:text-[#DFC787] hover:underline cursor-pointer"
                      >
                        {t('home.readMore')}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaved(`book:${book.slug}`)}
                        aria-label={saved ? t('saved.remove') : t('saved.save')}
                        className="text-[#5A677D] hover:text-[#0E274E] dark:text-[#98A7BE] dark:hover:text-[#DFC787] cursor-pointer"
                      >
                        <Bookmark className={`w-4 h-4 ${saved ? 'fill-current text-[#B48F3E] dark:text-[#DFC787]' : ''}`} />
                      </button>
                    </div>
                    <a
                      href={book.readUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F4EFE4]"
                    >
                      <span>{book.readPlatform}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
