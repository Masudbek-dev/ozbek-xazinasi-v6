import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { GeometricMark } from './GeometricMark';
import { ProvenanceInfo, getProvenanceText } from '../data/provenance';
import { useStore } from '../context/StoreContext';

interface HeritageImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  provenance?: ProvenanceInfo;
  showProvenance?: boolean;
}

export function HeritageImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
  provenance,
  showProvenance = false,
}: HeritageImageProps) {
  const { language, t } = useStore();
  const [failed, setFailed] = useState(false);

  const imageBlock =
    !src || failed ? (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F274D] to-[#081529] text-[#DFC787] p-6 text-center ${className}`}
      >
        <GeometricMark className="w-10 h-10 opacity-70 mb-3" />
        <span className="font-serif text-lg tracking-wide text-[#F5EFE2]">
          {fallbackLabel || alt}
        </span>
      </div>
    ) : (
      <div className={`overflow-hidden bg-[#EDE8DD] dark:bg-[#0D1E38] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );

  if (!showProvenance || !provenance) {
    return imageBlock;
  }

  const provText = getProvenanceText(provenance, language);

  return (
    <div className="space-y-1.5">
      {imageBlock}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-[#647187] dark:text-[#98A7BE]">
        <span title={provText.note}>{provText.label}</span>
        {provenance.archiveUrl && (
          <a
            href={provenance.archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 text-[#193D75] hover:underline dark:text-[#DFC787]"
          >
            <span>{provenance.archiveLabel || t('source.noteLabel')}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
}
