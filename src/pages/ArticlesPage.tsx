import { useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HeritageImage } from '../components/HeritageImage';
import { ARTICLE_PROVENANCE_BY_SLUG, VERIFIED_COMMONS_SOURCES, getProvenanceText } from '../data/provenance';

export function ArticlesPage({
  selectedSlug,
  onNavigate,
}: {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}) {
  const { db, language, t, lt, larr, isSaved, toggleSaved } = useStore();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const articleCategories = db.categories.filter((c) => c.scope === 'article');

  const getCategoryLabel = (slug: string) => {
    const found = db.categories.find((c) => c.slug === slug);
    return found ? lt(found.label) : slug;
  };

  const selectedArticle = selectedSlug
    ? db.articles.find((a) => a.slug === selectedSlug)
    : undefined;

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.articles.filter((article) => {
      const catMatch = activeCategory === 'all' || article.categorySlug === activeCategory;
      const qMatch =
        !q ||
        lt(article.title).toLowerCase().includes(q) ||
        lt(article.excerpt).toLowerCase().includes(q) ||
        larr(article.content).some((p) => p.toLowerCase().includes(q)) ||
        larr(article.tags).some((tag) => tag.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [db.articles, query, activeCategory, lt, larr]);

  if (selectedArticle) {
    const relatedFigures = db.historical_figures.filter((f) =>
      selectedArticle.relatedFigureSlugs.includes(f.slug)
    );
    const otherArticles = db.articles
      .filter((a) => a.id !== selectedArticle.id)
      .slice(0, 3);
    const provenanceInfo =
      ARTICLE_PROVENANCE_BY_SLUG[selectedArticle.slug] ?? VERIFIED_COMMONS_SOURCES.studyDesk;
    const provText = getProvenanceText(provenanceInfo, language);
    const paragraphs = larr(selectedArticle.content);
    const tags = larr(selectedArticle.tags);

    return (
      <article className="mx-auto max-w-4xl px-5 sm:px-8 py-12 sm:py-16">
        <button
          type="button"
          onClick={() => onNavigate('/maqolalar')}
          className="inline-flex items-center gap-2 text-sm text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#DFC787] mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('articles.back')}</span>
        </button>

        <header className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
            <span>{getCategoryLabel(selectedArticle.categorySlug)}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedArticle.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{lt(selectedArticle.readTime)}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedArticle.author}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] text-[#0E274E] dark:text-[#F6F1E7]">
            {lt(selectedArticle.title)}
          </h1>
          <p className="font-serif text-xl italic leading-relaxed text-[#4B586E] dark:text-[#B9C5D6] max-w-2xl">
            {lt(selectedArticle.excerpt)}
          </p>
        </header>

        {selectedArticle.imageUrl && (
          <figure className="mb-12">
            <HeritageImage
              src={selectedArticle.imageUrl}
              alt={lt(selectedArticle.title)}
              className="aspect-[16/9] w-full rounded-xl"
              provenance={provenanceInfo}
              showProvenance
            />
            <figcaption className="mt-2 text-xs font-serif italic text-[#647187] dark:text-[#8E9EB5]">
              {lt(selectedArticle.title)} — {provText.label}
            </figcaption>
          </figure>
        )}

        <div className="max-w-2xl space-y-6 text-[17px] leading-[1.82] text-[#243247] dark:text-[#D3DBE7]">
          {paragraphs.length > 0 ? (
            paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#0E274E] dark:first-letter:text-[#DFC787]'
                    : ''
                }
              >
                {para}
              </p>
            ))
          ) : (
            <p className="rounded-lg border border-dashed border-[#D4CCBC] p-4 text-sm italic text-[#647187]">
              [{t('i18n.pending')}] — {t('i18n.pendingNote')}
            </p>
          )}
        </div>

        <div className="mt-10 pt-6 border-t border-[#E6E0D3] dark:border-[#1A2D49] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#647187] dark:text-[#98A7BE]">
            {tags.join(' · ')}
          </p>
          <button
            type="button"
            onClick={() => toggleSaved(`article:${selectedArticle.slug}`)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-medium cursor-pointer transition-colors ${
              isSaved(`article:${selectedArticle.slug}`)
                ? 'border-[#C8A555] bg-[#C8A555]/15 text-[#0E274E] dark:text-[#DFC787]'
                : 'border-[#DCD5C6] dark:border-[#23395B] text-[#435169] dark:text-[#B9C5D6]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved(`article:${selectedArticle.slug}`) ? 'fill-current' : ''}`} />
            <span>{isSaved(`article:${selectedArticle.slug}`) ? t('saved.remove') : t('saved.save')}</span>
          </button>
        </div>

        <div className="mt-6 rounded-lg bg-[#F4F0E7]/80 dark:bg-[#0B1B34] border border-[#E6E0D3] dark:border-[#1A2D49] p-4 text-xs leading-relaxed text-[#4B586E] dark:text-[#AEBBD0]">
          <span className="font-medium text-[#0E274E] dark:text-[#DFC787]">
            {t('source.noteLabel')}:{' '}
          </span>
          {t('articles.sourceDisclaimer')}
        </div>

        {relatedFigures.length > 0 && (
          <div className="mt-12 pt-8 border-t border-[#E6E0D3] dark:border-[#1A2D49]">
            <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7] mb-4">
              {t('articles.relatedFigures')}
            </h2>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {relatedFigures.map((fig) => (
                <button
                  key={fig.id}
                  type="button"
                  onClick={() => onNavigate(`/tarix/${fig.slug}`)}
                  className="text-left group cursor-pointer"
                >
                  <p className="font-serif text-lg text-[#0E274E] dark:text-[#DFC787] group-hover:underline">
                    {fig.name}
                  </p>
                  <p className="text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
                    {fig.yearsLocalized ? lt(fig.yearsLocalized) : fig.years}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 pt-8 border-t border-[#E6E0D3] dark:border-[#1A2D49]">
          <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7] mb-6">
            {t('home.recent')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherArticles.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => onNavigate(`/maqolalar/${art.slug}`)}
                className="text-left group cursor-pointer space-y-2"
              >
                <p className="text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
                  {art.publishedAt}
                </p>
                <h3 className="font-serif text-xl font-medium text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                  {lt(art.title)}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16">
      <header className="max-w-3xl space-y-3 mb-10">
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
          {t('articles.title')}
        </h1>
        <p className="text-base sm:text-lg text-[#4B586E] dark:text-[#AEBBD0] leading-relaxed">
          {t('articles.subtitle')}
        </p>
      </header>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#E6E0D3] dark:border-[#1A2D49]">
        <div className="relative w-full md:max-w-sm">
          <Search className="w-4 h-4 text-[#647187] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('articles.search')}
            className="h-11 w-full rounded-lg border border-[#DCD5C6] dark:border-[#23395B] bg-white dark:bg-[#0D1E38] pl-10 pr-4 text-sm text-[#142033] dark:text-[#F1EDE4] placeholder:text-[#7B879B] focus:border-[#193D75] dark:focus:border-[#C8A555] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFEADF] dark:bg-[#0F213C]">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeCategory === 'all'
                ? 'bg-white text-[#0E274E] shadow-xs dark:bg-[#1E3A66] dark:text-[#F5EFE2]'
                : 'text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F5EFE2]'
            }`}
          >
            {t('library.allCategories')}
          </button>
          {articleCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === cat.slug
                  ? 'bg-white text-[#0E274E] shadow-xs dark:bg-[#1E3A66] dark:text-[#F5EFE2]'
                  : 'text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F5EFE2]'
              }`}
            >
              {lt(cat.label)}
            </button>
          ))}
        </div>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="py-20 text-center space-y-3">
          <p className="font-serif text-2xl text-[#0E274E] dark:text-[#F6F1E7]">
            {t('articles.empty')}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
            }}
            className="text-sm font-medium text-[#193D75] dark:text-[#DFC787] underline cursor-pointer"
          >
            {t('library.clearFilters')}
          </button>
        </div>
      ) : (
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        {filteredArticles.map((article) => (
          <article
            key={article.id}
            onClick={() => onNavigate(`/maqolalar/${article.slug}`)}
            className="group cursor-pointer flex flex-col"
          >
            <HeritageImage
              src={article.imageUrl}
              alt={lt(article.title)}
              className="aspect-[16/10] w-full rounded-xl"
              imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="mt-5 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
                <span>{getCategoryLabel(article.categorySlug)}</span>
                <span aria-hidden="true">·</span>
                <span>{article.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{lt(article.readTime)}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors leading-snug">
                {lt(article.title)}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#4B586E] dark:text-[#A8B6CA]">
                {lt(article.excerpt)}
              </p>
            </div>
          </article>
        ))}
      </div>
      )}
    </div>
  );
}
