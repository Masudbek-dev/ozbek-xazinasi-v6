interface GeometricMarkProps {
  className?: string;
}

/**
 * Restrained Timurid eight-pointed star (Rub el Hizb) emblem rendered as clean vector linework.
 */
export function GeometricMark({ className = 'w-5 h-5' }: GeometricMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="8"
        y="8"
        width="20"
        height="20"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="8"
        y="8"
        width="20"
        height="20"
        transform="rotate(45 18 18)"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="18" cy="18" r="3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function GirihDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-[#B48F3E]/70 dark:text-[#C8A555]/60 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-[#E6E0D3] dark:bg-[#1E314F]" />
      <GeometricMark className="w-4 h-4 shrink-0" />
      <div className="h-px flex-1 bg-[#E6E0D3] dark:bg-[#1E314F]" />
    </div>
  );
}
