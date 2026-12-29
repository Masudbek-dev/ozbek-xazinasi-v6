import { ArrowRight, Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  HERO_SAMARKAND_IMG,
  SILK_ROAD_MANUSCRIPT_IMG,
  ULUGBEK_OBSERVATORY_IMG,
} from '../data/seedData';
import { FIGURE_PROVENANCE_BY_SLUG, VERIFIED_COMMONS_SOURCES, getProvenanceText } from '../data/provenance';
import { BookCover } from '../components/BookCover';
import { GirihDivider } from '../components/GeometricMark';
import { HeritageImage } from '../components/HeritageImage';
import { MiniAtlasPreview } from '../components/MiniAtlasPreview';

export function HomePage({
  onNavigate,
  onOpenSearch,
}: {
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}) {
  const { db, language, t, lt } = useStore();

  const leadArticle = db.articles.find((a) => a.featured) || db.articles[0];
  const secondaryArticles = db.articles.filter((a) => a.id !== leadArticle?.id).slice(0, 3);
  const featuredBooks = db.books.slice(0, 6);
  const featuredFigures = db.historical_figures.slice(0, 4);
  const timelineEras = db.historical_eras;

  const getCategoryLabel = (slug: string) => {
    const cat = db.categories.find((c) => c.slug === slug);
    return cat ? lt(cat.label) : slug;
  };

  const heroProv = getProvenanceText(VERIFIED_COMMONS_SOURCES.registan, language);

  const discoveryMedia = [
    { image: ULUGBEK_OBSERVATORY_IMG, provenance: VERIFIED_COMMONS_SOURCES.ulugbekObservatory },
    { image: HERO_SAMARKAND_IMG, provenance: VERIFIED_COMMONS_SOURCES.registan },
    { image: SILK_ROAD_MANUSCRIPT_IMG, provenance: VERIFIED_COMMONS_SOURCES.manuscript },
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      {/* Hero Section — Balanced 2-Column Editorial Split */}
      <section className="pt-10 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 sm:py-4">
            <div className="space-y-6">
              <p className="text-xs font-sans font-medium tracking-[0.14em] text-[#99762C] dark:text-[#C8A555]">
                {db.site_settings.founderName} · {t('nav.subtitle')}
              </p>
              <h1 className="font-serif text-[clamp(2.5rem,4.4vw,4.1rem)] font-medium leading-[1.06] tracking-[-0.01em] text-[#0E274E] dark:text-[#F6F1E7]">
                {lt(db.site_settings.heroTitle)}
              </h1>
              <p className="max-w-xl text-base sm:text-[17px] leading-[1.68] text-[#435169] dark:text-[#B4C0D2]">
                {lt(db.site_settings.heroSubtitle)}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/tarix')}
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#0E274E] px-6 text-sm font-medium text-[#FAF8F4] hover:bg-[#193D75] dark:bg-[#C8A555] dark:text-[#071120] dark:hover:bg-[#DFC787] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t('home.exploreHistory')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/kutubxona')}
                className="inline-flex h-12 items-center rounded-lg border border-[#D4CCBC] dark:border-[#243B5E] px-5 text-sm font-medium text-[#0E274E] dark:text-[#F1EDE4] hover:bg-[#F1ECE2] dark:hover:bg-[#10213A] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('home.openLibrary')}
              </button>
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label={t('search.globalLabel')}
                className="inline-flex h-12 items-center gap-2 rounded-lg px-3.5 text-sm text-[#4B586E] hover:text-[#0E274E] hover:bg-[#F1ECE2] dark:text-[#A4B2C6] dark:hover:text-[#DFC787] dark:hover:bg-[#10213A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>{t('search.globalLabel')}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-2">
            <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-xl overflow-hidden shadow-sm border border-[#DCD5C6] dark:border-[#1E3557]">
              <HeritageImage
                src={HERO_SAMARKAND_IMG}
                alt={t('home.heroImageCaption')}
                className="h-full w-full"
                imgClassName="lg:h-full object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071120]/82 via-[#071120]/30 to-transparent p-5 sm:p-6">
                <p className="text-xs text-[#F5EFE2]/95 font-serif italic">
                  {t('home.heroImageCaption')}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#647187] dark:text-[#98A7BE] px-1">
              <span>{heroProv.label}</span>
              <a
                href={VERIFIED_COMMONS_SOURCES.registan.archiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#193D75] hover:underline dark:text-[#DFC787]"
              >
                {VERIFIED_COMMONS_SOURCES.registan.archiveLabel}
              </a>
            </div>
          </div>
        </div>

        {/* Full-width archival index row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 border-y border-[#E6E0D3] dark:border-[#1A2D49] divide-y md:divide-y-0 md:divide-x divide-[#E6E0D3] dark:divide-[#1A2D49]">
          {[
            { value: db.historical_eras.length, label: t('home.statEras'), route: '/tarix' },
            { value: db.historical_figures.length, label: t('home.statFigures'), route: '/tarix' },
            { value: db.books.length, label: t('home.statBooks'), route: '/kutubxona' },
            { value: db.historical_maps.length, label: t('home.statMaps'), route: '/xaritalar' },
          ].map((stat) => (
            <button
              key={stat.label}
              type="button"
              onClick={() => onNavigate(stat.route)}
              className="flex items-baseline justify-between px-4 sm:px-6 py-5 text-left hover:bg-[#F3EFE6]/70 dark:hover:bg-[#0D1E38]/70 transition-colors cursor-pointer"
            >
              <span className="text-xs font-medium text-[#55637A] dark:text-[#9DAAC0]">
                {stat.label}
              </span>
              <span className="font-serif text-3xl font-medium text-[#0E274E] dark:text-[#DFC787] tabular-nums">
                {stat.value}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Mission Band */}
      <section className="py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-[#E6E0D3] dark:border-[#1A2D49] pb-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#99762C] dark:text-[#C8A555] mb-2">
              {t('home.missionLabel')}
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#0E274E] dark:text-[#F6F1E7] leading-tight">
              {t('home.eyebrow')}
            </h2>
          </div>
          <div className="lg:col-span-8 text-[15px] leading-[1.76] text-[#435169] dark:text-[#B4C0D2]">
            <p>{t('home.missionText')}</p>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-12">
        <div className="flex items-end justify-between gap-4 mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
            {t('home.featuredBooks')}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/kutubxona')}
            className="text-sm font-medium text-[#193D75] hover:text-[#0E274E] dark:text-[#DFC787] dark:hover:text-[#F4E3B4] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {t('home.viewAll')}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {featuredBooks.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => onNavigate(`/kutubxona/${book.slug}`)}
              className="group text-left cursor-pointer focus-visible:outline-none"
            >
              <BookCover book={book} className="group-hover:-translate-y-1" />
              <div className="mt-3 space-y-0.5">
                <h3 className="font-serif text-lg font-medium text-[#0E274E] dark:text-[#F6F1E7] leading-snug truncate">
                  {book.titleLocalized ? lt(book.titleLocalized) : book.title}
                </h3>
                <p className="text-xs text-[#5E6C82] dark:text-[#98A7BE] truncate">
                  {book.author}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <GirihDivider />

      {/* Interactive Historical Timeline Rail + Live Map Preview */}
      <section className="py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                  {t('home.timelineTitle')}
                </h2>
                <p className="text-xs text-[#647187] dark:text-[#98A7BE] mt-1">
                  {t('home.timelineSubtitle')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/tarix')}
                className="text-sm font-medium text-[#193D75] hover:text-[#0E274E] dark:text-[#DFC787] dark:hover:text-[#F4E3B4] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {t('home.viewAll')}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-[#E6E0D3] dark:divide-[#1A2D49] border-t border-b border-[#E6E0D3] dark:border-[#1A2D49] max-h-[430px] overflow-y-auto pr-1">
              {timelineEras.map((era) => (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => onNavigate(`/tarix?era=${era.slug}`)}
                  className="w-full py-3.5 px-2 flex items-baseline justify-between gap-4 text-left hover:bg-[#F3EFE6]/70 dark:hover:bg-[#0D1E38]/70 transition-colors cursor-pointer group"
                >
                  <div className="grid grid-cols-12 gap-3 w-full items-baseline">
                    <span className="col-span-4 font-mono text-[11px] text-[#99762C] dark:text-[#C8A555] tabular-nums">
                      {era.periodLocalized ? lt(era.periodLocalized) : era.period}
                    </span>
                    <span className="col-span-8 font-serif text-lg text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                      {lt(era.title)}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#647187] shrink-0 opacity-60 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <MiniAtlasPreview onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      <GirihDivider />

      {/* Featured Articles — 3-Tier Editorial Salience */}
      <section className="py-14">
        <div className="flex items-end justify-between gap-4 mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
            {t('home.featuredArticles')}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/maqolalar')}
            className="text-sm font-medium text-[#193D75] hover:text-[#0E274E] dark:text-[#DFC787] dark:hover:text-[#F4E3B4] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {t('home.viewAll')}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {leadArticle && (
            <article
              onClick={() => onNavigate(`/maqolalar/${leadArticle.slug}`)}
              className="lg:col-span-7 group cursor-pointer"
            >
              <HeritageImage
                src={leadArticle.imageUrl}
                alt={lt(leadArticle.title)}
                className="aspect-[16/10] w-full rounded-xl"
                imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="mt-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
                  <span>{getCategoryLabel(leadArticle.categorySlug)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lt(leadArticle.readTime)}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium leading-[1.18] text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                  {lt(leadArticle.title)}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#4B586E] dark:text-[#B0BCCF] max-w-2xl">
                  {lt(leadArticle.excerpt)}
                </p>
              </div>
            </article>
          )}

          <div className="lg:col-span-5 flex flex-col divide-y divide-[#E6E0D3] dark:divide-[#1A2D49]">
            {secondaryArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => onNavigate(`/maqolalar/${article.slug}`)}
                className="py-6 first:pt-0 last:pb-0 group cursor-pointer grid grid-cols-12 gap-5 items-start"
              >
                <div className="col-span-8 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
                    <span>{getCategoryLabel(article.categorySlug)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lt(article.readTime)}</span>
                  </div>
                  <h3 className="font-serif text-xl font-medium leading-snug text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                    {lt(article.title)}
                  </h3>
                  <p className="text-sm text-[#4B586E] dark:text-[#A8B6CA] line-clamp-2">
                    {lt(article.excerpt)}
                  </p>
                </div>
                <div className="col-span-4">
                  <HeritageImage
                    src={article.imageUrl}
                    alt={lt(article.title)}
                    className="aspect-[4/3] w-full rounded-lg"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GirihDivider />

      {/* Historical Figures Spotlight */}
      <section className="py-14">
        <div className="flex items-end justify-between gap-4 mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
            {t('home.figures')}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/tarix')}
            className="text-sm font-medium text-[#193D75] hover:text-[#0E274E] dark:text-[#DFC787] dark:hover:text-[#F4E3B4] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            {t('home.viewAll')}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredFigures.map((fig) => (
            <button
              key={fig.id}
              type="button"
              onClick={() => onNavigate(`/tarix/${fig.slug}`)}
              className="group text-left cursor-pointer focus-visible:outline-none"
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
                  <span className="relative font-serif text-7xl font-medium tracking-tight text-[#DFC787]/90 self-center">
                    {fig.monogram}
                  </span>
                  <span className="relative text-xs text-[#CED6E2]/80">
                    {lt(fig.birthPlace)}
                  </span>
                </div>
              )}

              <div className="mt-4 space-y-1">
                <p className="text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
                  {fig.yearsLocalized ? lt(fig.yearsLocalized) : fig.years}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                  {fig.name}
                </h3>
                <p className="text-sm text-[#4B586E] dark:text-[#A8B6CA] line-clamp-2">
                  {lt(fig.title)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <GirihDivider />

      {/* Featured Cultural & Scientific Discoveries */}
      <section className="py-14">
        <div className="mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
            {t('home.discoveriesTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {db.discoveries.map((item, idx) => {
            const media = discoveryMedia[idx % discoveryMedia.length];
            const route = item.linkHash.startsWith('#') ? item.linkHash.slice(1) : item.linkHash;
            return (
              <article
                key={item.id}
                onClick={() => onNavigate(route)}
                className="group cursor-pointer flex flex-col"
              >
                <HeritageImage
                  src={media.image}
                  alt={lt(item.title)}
                  className="aspect-[4/3] w-full rounded-xl"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  provenance={media.provenance}
                  showProvenance
                />
                <div className="mt-4 space-y-1.5">
                  <p className="text-xs font-mono text-[#99762C] dark:text-[#C8A555] tabular-nums">
                    0{idx + 1} · {item.period}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7] group-hover:text-[#1F4B8E] dark:group-hover:text-[#DFC787] transition-colors">
                    {lt(item.title)}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B586E] dark:text-[#A8B6CA]">
                    {lt(item.summary)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
