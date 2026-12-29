import { BookRecord } from '../types/heritage';

const TONE_CLASSES: Record<BookRecord['coverTone'], string> = {
  royal: 'from-[#0E2852] via-[#133468] to-[#081730] text-[#F7F1E3]',
  obsidian: 'from-[#111926] via-[#182334] to-[#0B111A] text-[#F4EFE4]',
  emerald: 'from-[#0E3631] via-[#144640] to-[#09211E] text-[#F5F0E4]',
  burgundy: 'from-[#421B26] via-[#532230] to-[#290F17] text-[#F6EFE2]',
  bronze: 'from-[#3D2E18] via-[#4F3B20] to-[#241B0E] text-[#F7F0E0]',
  slate: 'from-[#1B2A3D] via-[#243750] to-[#111B28] text-[#F4EFE5]',
};

function CoverMotif({ motif }: { motif: BookRecord['coverMotif'] }) {
  switch (motif) {
    case 'star':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 text-[#D8B96D]/75" aria-hidden="true">
          <rect x="20" y="20" width="40" height="40" stroke="currentColor" strokeWidth="1" />
          <rect x="20" y="20" width="40" height="40" transform="rotate(45 40 40)" stroke="currentColor" strokeWidth="1" />
          <circle cx="40" cy="40" r="9" stroke="currentColor" strokeWidth="1" />
          <circle cx="40" cy="40" r="2" fill="currentColor" />
        </svg>
      );
    case 'astrolabe':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 text-[#D8B96D]/75" aria-hidden="true">
          <circle cx="40" cy="42" r="22" stroke="currentColor" strokeWidth="1" />
          <circle cx="40" cy="42" r="15" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
          <circle cx="40" cy="14" r="4" stroke="currentColor" strokeWidth="1" />
          <line x1="18" y1="42" x2="62" y2="42" stroke="currentColor" strokeWidth="0.8" />
          <line x1="40" y1="20" x2="40" y2="64" stroke="currentColor" strokeWidth="0.8" />
          <line x1="25" y1="27" x2="55" y2="57" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 text-[#D8B96D]/75" aria-hidden="true">
          <path d="M18 64V36C18 24 40 12 40 12C40 12 62 24 62 36V64H18Z" stroke="currentColor" strokeWidth="1" />
          <path d="M26 64V40C26 32 40 23 40 23C40 23 54 32 54 40V64" stroke="currentColor" strokeWidth="0.85" />
          <line x1="14" y1="64" x2="66" y2="64" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 text-[#D8B96D]/75" aria-hidden="true">
          <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="0.9" />
          <polygon points="40,14 45,35 66,40 45,45 40,66 35,45 14,40 35,35" stroke="currentColor" strokeWidth="1" fill="none" />
          <circle cx="40" cy="40" r="3" fill="currentColor" />
        </svg>
      );
    case 'scroll':
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 text-[#D8B96D]/75" aria-hidden="true">
          <rect x="20" y="18" width="40" height="44" rx="2" stroke="currentColor" strokeWidth="1" />
          <rect x="25" y="23" width="30" height="34" stroke="currentColor" strokeWidth="0.7" />
          <line x1="30" y1="33" x2="50" y2="33" stroke="currentColor" strokeWidth="0.85" />
          <line x1="30" y1="40" x2="50" y2="40" stroke="currentColor" strokeWidth="0.85" />
          <line x1="30" y1="47" x2="43" y2="47" stroke="currentColor" strokeWidth="0.85" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 80" fill="none" className="w-16 h-16 text-[#D8B96D]/75" aria-hidden="true">
          <path d="M18 54L24 26L40 38L56 26L62 54H18Z" stroke="currentColor" strokeWidth="1" />
          <line x1="18" y1="60" x2="62" y2="60" stroke="currentColor" strokeWidth="1" />
          <circle cx="40" cy="21" r="2.5" fill="currentColor" />
        </svg>
      );
  }
}

export function BookCover({ book, className = '' }: { book: BookRecord; className?: string }) {
  const tone = TONE_CLASSES[book.coverTone] ?? TONE_CLASSES.royal;

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gradient-to-br ${tone} shadow-sm transition-transform duration-200 ${className}`}
    >
      {/* Subtle book spine crease */}
      <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 to-transparent pointer-events-none" />
      {/* Inner gold hairline frame */}
      <div className="absolute inset-3.5 border border-[#D8B96D]/35 rounded-sm pointer-events-none" />
      <div className="relative flex h-full flex-col items-center justify-between px-6 py-7 text-center">
        <span className="text-[11px] tracking-[0.18em] text-[#DFC787]/80 font-sans tabular-nums">
          {book.year}
        </span>

        <div className="flex flex-col items-center gap-4">
          <CoverMotif motif={book.coverMotif} />
          <h4 className="font-serif text-[21px] leading-[1.15] font-medium tracking-tight text-[#FAF6EC] max-w-[14ch]">
            {book.title}
          </h4>
        </div>

        <div className="w-full pt-3 border-t border-[#D8B96D]/25">
          <p className="text-xs font-sans text-[#E7DFCD]/85 tracking-wide truncate">
            {book.author}
          </p>
        </div>
      </div>
    </div>
  );
}
