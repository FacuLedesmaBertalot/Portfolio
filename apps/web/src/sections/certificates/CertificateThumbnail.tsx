import { FileText, ImageOff, Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';
import type { CertificateFile } from '@/types/certificates';

interface CertificateThumbnailProps {
  file: CertificateFile;
  label: string;
  onOpen: () => void;
}

const iconClasses = 'text-ink-muted';
const expandHint =
  'absolute right-0.5 bottom-0.5 grid size-5 place-items-center rounded-sm bg-surface/90 text-ink shadow-raised transition-opacity duration-150 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:opacity-100';

function ThumbnailImage({ src, alt }: Readonly<{ src: string; alt: string }>) {
  const [failed, setFailed] = useState(false);

  if (failed) return <ImageOff size={20} role="img" aria-label={alt} className={iconClasses} />;
  return (
    <img
      src={src}
      alt={alt}
      width={72}
      height={54}
      loading="lazy"
      decoding="async"
      onError={() => {
        setFailed(true);
      }}
      className="absolute inset-0 size-full object-cover"
    />
  );
}

export function CertificateThumbnail({ file, label, onOpen }: Readonly<CertificateThumbnailProps>) {
  const localized = useLocalized();

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={label}
      aria-haspopup="dialog"
      className={cx(
        'group relative grid aspect-4/3 w-15 shrink-0 cursor-zoom-in place-items-center overflow-hidden rounded-sm bg-sunken sm:w-18',
        'after:absolute after:inset-0 after:rounded-sm after:ring-1 after:ring-ink/12 after:ring-inset',
        focusRing,
      )}
    >
      {file.kind === 'image' ? (
        <ThumbnailImage src={file.thumb} alt={localized(file.alt)} />
      ) : (
        <FileText size={20} aria-hidden className={iconClasses} />
      )}
      <span aria-hidden className={expandHint}>
        <Maximize2 size={12} />
      </span>
    </button>
  );
}
