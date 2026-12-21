import { FileText, ImageOff } from 'lucide-react';
import { useState } from 'react';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import type { CertificateFile } from '@/types/certificates';

interface CertificateThumbnailProps {
  file: CertificateFile;
}

const iconClasses = 'text-ink-muted';

function ThumbnailImage({ src, alt }: Readonly<{ src: string; alt: string }>) {
  const [failed, setFailed] = useState(false);

  if (failed) return <ImageOff size={20} role="img" aria-label={alt} className={iconClasses} />;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => {
        setFailed(true);
      }}
      className="absolute inset-0 size-full object-cover"
    />
  );
}

export function CertificateThumbnail({ file }: Readonly<CertificateThumbnailProps>) {
  const localized = useLocalized();

  return (
    <div className="relative grid aspect-4/3 w-15 shrink-0 place-items-center sm:w-18 overflow-hidden rounded-sm bg-sunken after:absolute after:inset-0 after:rounded-sm after:ring-1 after:ring-ink/12 after:ring-inset">
      {file.kind === 'image' ? (
        <ThumbnailImage src={file.thumb} alt={localized(file.alt)} />
      ) : (
        <FileText size={20} aria-hidden className={iconClasses} />
      )}
    </div>
  );
}
