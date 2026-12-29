import { ExternalLink } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FOUNDER_DESK_IMG } from '../data/seedData';
import { VERIFIED_COMMONS_SOURCES } from '../data/provenance';
import { HeritageImage } from '../components/HeritageImage';
import { GirihDivider } from '../components/GeometricMark';

export function AuthorPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const { db, t, lt } = useStore();

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-medium tracking-[0.14em] text-[#99762C] dark:text-[#C8A555]">
            {db.site_settings.siteName} · {t('author.role')}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] text-[#0E274E] dark:text-[#F6F1E7]">
            {t('author.title')}
          </h1>
          <p className="text-[16px] sm:text-[17px] leading-[1.78] text-[#2F3D54] dark:text-[#CFD7E4]">
            {t('author.bioLead')}
          </p>
          <p className="text-[16px] leading-[1.78] text-[#435169] dark:text-[#B4C0D2]">
            {t('home.missionText')}
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <a
              href={db.site_settings.productionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0E274E] px-5 text-sm font-medium text-[#FAF8F4] hover:bg-[#193D75] dark:bg-[#C8A555] dark:text-[#071120] dark:hover:bg-[#DFC787] transition-colors whitespace-nowrap"
            >
              <span>{t('author.visitProduction')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/maqolalar')}
              className="inline-flex h-11 items-center rounded-lg border border-[#D4CCBC] dark:border-[#243B5E] px-5 text-sm font-medium text-[#0E274E] dark:text-[#F1EDE4] hover:bg-[#F1ECE2] dark:hover:bg-[#10213A] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('nav.articles')}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeritageImage
            src={FOUNDER_DESK_IMG}
            alt={db.site_settings.siteName}
            className="h-full min-h-[300px] w-full rounded-xl"
            imgClassName="lg:h-full object-center"
            provenance={VERIFIED_COMMONS_SOURCES.studyDesk}
            showProvenance
          />
        </div>
      </div>

      <GirihDivider className="my-16" />

      <section>
        <h2 className="font-serif text-3xl font-medium text-[#0E274E] dark:text-[#F6F1E7] mb-8">
          {t('author.pillarsTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { num: '01', title: t('author.pillar1Title'), body: t('author.pillar1Body') },
            { num: '02', title: t('author.pillar2Title'), body: t('author.pillar2Body') },
            { num: '03', title: t('author.pillar3Title'), body: t('author.pillar3Body') },
          ].map((item) => (
            <div key={item.num} className="space-y-2.5">
              <span className="font-mono text-xs text-[#99762C] dark:text-[#C8A555] tabular-nums">
                {item.num}.
              </span>
              <h3 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4B586E] dark:text-[#AEBBD0]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-xl border border-[#E6E0D3] dark:border-[#1A2D49] bg-[#F4F0E7]/60 dark:bg-[#0B1B34] p-8 sm:p-10">
        <p className="text-xs font-medium text-[#99762C] dark:text-[#C8A555] mb-2">
          {t('footer.project')}
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0E274E] dark:text-[#F6F1E7] mb-3">
          {lt(db.site_settings.futureAiTitle)}
        </h2>
        <p className="text-sm sm:text-[15px] leading-relaxed text-[#435169] dark:text-[#B4C0D2] max-w-3xl">
          {lt(db.site_settings.futureAiNote)}
        </p>
      </section>
    </div>
  );
}
