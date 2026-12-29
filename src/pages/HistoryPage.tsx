import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HeritageImage } from '../components/HeritageImage';
import { GirihDivider } from '../components/GeometricMark';
import { FIGURE_PROVENANCE_BY_SLUG } from '../data/provenance';

export function HistoryPage({
  selectedFigureSlug,
  initialEraSlug,
  onNavigate,
}: {
  selectedFigureSlug?: string;
  initialEraSlug?: string;
  onNavigate: (path: string) => void;
}) {
  const { db, t, lt, larr } = useStore();
  const [activeTab, setActiveTab] = useState<'eras' | 'figures'>('eras');
  const [query, setQuery] = useState('');
  const [expandedEraId, setExpandedEraId] = useState<string>(() => {
    if (initialEraSlug) {
      const match = db.historical_eras.find((e) => e.slug === initialEraSlug);
      if (match) return match.id;
    }
    return db.historical_eras[5]?.id || db.historical_eras[0]?.id || '';
  });

  useEffect(() => {
    if (initialEraSlug) {
      const match = db.historical_eras.find((e) => e.slug === initialEraSlug);
      if (match) {
        setActiveTab('eras');
        setExpandedEraId(match.id);
      }
    }
  }, [initialEraSlug, db.historical_eras]);

  const filteredEras = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return db.historical_eras;
    return db.historical_eras.filter((era) => {
      const eraPeriod = era.periodLocalized ? lt(era.periodLocalized) : era.period;
      return (
        lt(era.title).toLowerCase().includes(q) ||
        lt(era.summary).toLowerCase().includes(q) ||
        lt(era.details).toLowerCase().includes(q) ||
        eraPeriod.toLowerCase().includes(q) ||
        larr(era.keyCities).some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [db.historical_eras, query, lt, larr]);

  const filteredFigures = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return db.historical_figures;
    return db.historical_figures.filter((fig) => {
      const years = fig.yearsLocalized ? lt(fig.yearsLocalized) : fig.years;
      return (
        fig.name.toLowerCase().includes(q) ||
        lt(fig.title).toLowerCase().includes(q) ||
        lt(fig.birthPlace).toLowerCase().includes(q) ||
        lt(fig.biography).toLowerCase().includes(q) ||
        years.toLowerCase().includes(q)
      );
    });
  }, [db.historical_figures, query, lt]);

  const selectedFigure = selectedFigureSlug
    ? db.historical_figures.find((f) => f.slug === selectedFigureSlug)
    : undefined;

  if (selectedFigure) {
    const relatedArticles = db.articles.filter((a) =>
      selectedFigure.relatedArticleSlugs.includes(a.slug)
    );
    const era = db.historical_eras.find((e) => e.slug === selectedFigure.eraSlug);
    const years = selectedFigure.yearsLocalized ? lt(selectedFigure.yearsLocalized) : selectedFigure.years;
    const achievements = larr(selectedFigure.achievements);

    return (
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-16">
        <button
          type="button"
          onClick={() => onNavigate('/tarix')}
          className="inline-flex items-center gap-2 text-sm text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#DFC787] mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('history.back')}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            {selectedFigure.portraitUrl ? (
              <HeritageImage
                src={selectedFigure.portraitUrl}
                alt={selectedFigure.name}
                className="aspect-[3/4] w-full rounded-xl"
                imgClassName={
                  selectedFigure.slug === 'abu-rayhon-beruniy' ||
                  selectedFigure.slug === 'muhammad-al-xorazmiy' ||
                  selectedFigure.slug === 'ahmad-al-fargoniy'
                    ? 'object-contain bg-[#141A24] p-2'
                    : 'object-top'
                }
                provenance={FIGURE_PROVENANCE_BY_SLUG[selectedFigure.slug]}
                showProvenance
              />
            ) : (
              <div className="aspect-[3/4] w-full rounded-xl bg-gradient-to-br from-[#0F274D] to-[#08162C] p-8 flex flex-col justify-between text-[#F5EFE2] relative overflow-hidden">
                <div className="absolute inset-5 border border-[#C8A555]/25 rounded-lg pointer-events-none" />
                <span className="relative text-xs font-mono text-[#DFC787] tabular-nums">
                  {years}
                </span>
                <span className="relative font-serif text-8xl font-medium text-[#DFC787]/90 self-center">
                  {selectedFigure.monogram}
                </span>
                <span className="relative text-xs text-[#CED6E2]/80">
                  {lt(selectedFigure.birthPlace)}
                </span>
              </div>
            )}

            <dl className="divide-y divide-[#E6E0D3] dark:divide-[#1A2D49] border-t border-b border-[#E6E0D3] dark:border-[#1A2D49] text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#647187] dark:text-[#8E9EB5]">{t('history.years')}</dt>
                <dd className="font-mono text-[#0E274E] dark:text-[#F4EFE4] tabular-nums">
                  {years}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#647187] dark:text-[#8E9EB5]">{t('history.birthPlace')}</dt>
                <dd className="text-right text-[#0E274E] dark:text-[#F4EFE4]">
                  {lt(selectedFigure.birthPlace)}
                </dd>
              </div>
              {era && (
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#647187] dark:text-[#8E9EB5]">{t('history.eraLabel')}</dt>
                  <dd className="text-right text-[#0E274E] dark:text-[#F4EFE4]">
                    {lt(era.title)}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="lg:col-span-8 space-y-10">
            <header className="space-y-3">
              <p className="text-xs font-mono text-[#99762C] dark:text-[#C8A555] tabular-nums">
                {years}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                {selectedFigure.name}
              </h1>
              <p className="font-serif text-xl italic text-[#435169] dark:text-[#B9C5D6]">
                {lt(selectedFigure.title)}
              </p>
            </header>

            <p className="text-[16px] sm:text-[17px] leading-[1.8] text-[#28354A] dark:text-[#D1D9E6] max-w-2xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#0E274E] dark:first-letter:text-[#DFC787]">
              {lt(selectedFigure.biography)}
            </p>

            <div className="space-y-4 pt-6 border-t border-[#E6E0D3] dark:border-[#1A2D49]">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                {t('history.achievements')}
              </h2>
              <ul className="space-y-2.5 text-[15px] text-[#35445C] dark:text-[#C4CEDD]">
                {achievements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#99762C] dark:text-[#C8A555] mt-1 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#E6E0D3] dark:border-[#1A2D49]">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                {t('history.timeline')}
              </h2>
              <div className="divide-y divide-[#EDE8DD] dark:divide-[#172A46]">
                {selectedFigure.timeline.map((step, idx) => (
                  <div key={idx} className="py-3.5 grid grid-cols-12 gap-4 items-baseline">
                    <span className="col-span-3 sm:col-span-2 font-mono text-sm text-[#99762C] dark:text-[#C8A555] tabular-nums">
                      {step.year}
                    </span>
                    <span className="col-span-9 sm:col-span-10 text-[15px] text-[#2F3D54] dark:text-[#CFD7E4]">
                      {lt(step.event)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {relatedArticles.length > 0 && (
              <div className="space-y-4 pt-6 border-t border-[#E6E0D3] dark:border-[#1A2D49]">
                <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                  {t('history.relatedArticles')}
                </h2>
                <div className="divide-y divide-[#EDE8DD] dark:divide-[#172A46]">
                  {relatedArticles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => onNavigate(`/maqolalar/${art.slug}`)}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left group cursor-pointer"
                    >
                      <div>
                        <p className="font-serif text-xl text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                          {lt(art.title)}
                        </p>
                        <p className="text-xs text-[#647187] dark:text-[#98A7BE] mt-1 tabular-nums">
                          {art.publishedAt} · {lt(art.readTime)}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#647187] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16">
      <header className="max-w-3xl space-y-3 mb-10">
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
          {t('history.title')}
        </h1>
        <p className="text-base sm:text-lg text-[#4B586E] dark:text-[#AEBBD0] leading-relaxed">
          {t('history.subtitle')}
        </p>
      </header>

      {/* Section tabs + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E6E0D3] dark:border-[#1A2D49]">
        <div className="inline-flex p-1 rounded-lg bg-[#EFEADF] dark:bg-[#0F213C] w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('eras')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'eras'
                ? 'bg-white text-[#0E274E] shadow-xs dark:bg-[#1E3A66] dark:text-[#F5EFE2]'
                : 'text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F5EFE2]'
            }`}
          >
            {t('history.tabEras')} ({filteredEras.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('figures')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'figures'
                ? 'bg-white text-[#0E274E] shadow-xs dark:bg-[#1E3A66] dark:text-[#F5EFE2]'
                : 'text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F5EFE2]'
            }`}
          >
            {t('history.tabFigures')} ({filteredFigures.length})
          </button>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-[#647187] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={activeTab === 'eras' ? t('history.searchEras') : t('history.searchFigures')}
            className="h-10 w-full rounded-lg border border-[#DCD5C6] dark:border-[#23395B] bg-white dark:bg-[#0D1E38] pl-10 pr-4 text-sm text-[#142033] dark:text-[#F1EDE4] placeholder:text-[#7B879B] focus:border-[#193D75] dark:focus:border-[#C8A555] focus:outline-none"
          />
        </div>
      </div>

      {activeTab === 'eras' ? (
        filteredEras.length === 0 ? (
          <div className="py-16 text-center text-[#5A677D] dark:text-[#9DAAC0]">
            {t('history.emptyEras')}
          </div>
        ) : (
        <div className="mt-8 divide-y divide-[#E6E0D3] dark:divide-[#1A2D49]">
          {filteredEras.map((era) => {
            const expanded = expandedEraId === era.id;
            const eraPeriod = era.periodLocalized ? lt(era.periodLocalized) : era.period;
            return (
              <div key={era.id} className="py-6">
                <button
                  type="button"
                  onClick={() => setExpandedEraId(expanded ? '' : era.id)}
                  className="w-full flex items-start justify-between gap-6 text-left cursor-pointer group"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 w-full items-baseline">
                    <span className="md:col-span-3 font-mono text-xs sm:text-sm text-[#99762C] dark:text-[#C8A555] tabular-nums">
                      {String(era.order).padStart(2, '0')} · {eraPeriod}
                    </span>
                    <div className="md:col-span-9 space-y-1.5">
                      <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                        {lt(era.title)}
                      </h2>
                      <p className="text-[15px] text-[#4B586E] dark:text-[#AEBBD0] max-w-2xl">
                        {lt(era.summary)}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#647187] shrink-0 mt-1 transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expanded && (
                  <div className="mt-6 md:grid md:grid-cols-12 md:gap-8">
                    <div className="md:col-start-4 md:col-span-9 space-y-5 pt-4 border-t border-[#EDE8DD] dark:border-[#172A46]">
                      <p className="text-[15px] leading-[1.78] text-[#2F3D54] dark:text-[#CFD7E4] max-w-2xl">
                        {lt(era.details)}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                        <div>
                          <p className="text-xs font-medium text-[#647187] dark:text-[#8E9EB5] mb-1.5">
                            {t('history.cities')}
                          </p>
                          <p className="text-[#142033] dark:text-[#E5E9F0]">
                            {larr(era.keyCities).join(' · ')}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-[#647187] dark:text-[#8E9EB5] mb-1.5">
                            {t('history.highlights')}
                          </p>
                          <ul className="space-y-1 text-[#142033] dark:text-[#E5E9F0]">
                            {larr(era.highlights).map((h, i) => (
                              <li key={i}>— {h}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        )
      ) : filteredFigures.length === 0 ? (
        <div className="py-16 text-center text-[#5A677D] dark:text-[#9DAAC0]">
          {t('history.emptyFigures')}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredFigures.map((fig) => (
            <button
              key={fig.id}
              type="button"
              onClick={() => onNavigate(`/tarix/${fig.slug}`)}
              className="group text-left cursor-pointer flex flex-col"
            >
              {fig.portraitUrl ? (
                <HeritageImage
                  src={fig.portraitUrl}
                  alt={fig.name}
                  className="aspect-[3/4] w-full rounded-xl"
                  imgClassName={`${
                    fig.slug === 'abu-rayhon-beruniy' ||
                    fig.slug === 'muhammad-al-xorazmiy' ||
                    fig.slug === 'ahmad-al-fargoniy'
                      ? 'object-center'
                      : 'object-top'
                  } transition-transform duration-300 group-hover:scale-[1.03]`}
                  provenance={FIGURE_PROVENANCE_BY_SLUG[fig.slug]}
                  showProvenance
                />
              ) : (
                <div className="aspect-[3/4] w-full rounded-xl bg-gradient-to-br from-[#0F274D] to-[#08162C] dark:from-[#122B54] dark:to-[#081325] p-6 flex flex-col justify-between text-[#F5EFE2] relative overflow-hidden">
                  <div className="absolute inset-4 border border-[#C8A555]/25 rounded-lg pointer-events-none" />
                  <span className="relative text-xs font-mono text-[#DFC787]/80 tabular-nums">
                    {fig.yearsLocalized ? lt(fig.yearsLocalized) : fig.years}
                  </span>
                  <span className="relative font-serif text-7xl font-medium text-[#DFC787]/90 self-center">
                    {fig.monogram}
                  </span>
                  <span className="relative text-xs text-[#CED6E2]/80 truncate">
                    {lt(fig.birthPlace)}
                  </span>
                </div>
              )}
              <div className="mt-4 space-y-1">
                <p className="text-xs font-mono text-[#647187] dark:text-[#98A7BE] tabular-nums">
                  {fig.yearsLocalized ? lt(fig.yearsLocalized) : fig.years}
                </p>
                <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                  {fig.name}
                </h2>
                <p className="text-sm text-[#4B586E] dark:text-[#A8B6CA] line-clamp-2">
                  {lt(fig.title)}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      <GirihDivider className="mt-16" />
    </div>
  );
}
