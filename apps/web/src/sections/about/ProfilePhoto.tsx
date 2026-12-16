import { UserRound } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { profilePhoto } from '@/data/about/photo';

const FRAME = 'aspect-[4/5] w-full max-w-56 rounded-lg border border-line';

export function ProfilePhoto() {
  const { t } = useTranslation('about');
  const { src, width, height } = profilePhoto;

  // El hueco es decorativo: hasta que haya foto no hay nada que anunciar.
  if (!src) {
    return (
      <div aria-hidden="true" className={`${FRAME} grid place-items-center bg-sunken`}>
        <UserRound size={64} strokeWidth={1.25} className="text-line-strong" />
      </div>
    );
  }

  return (
    <img
      src={src}
      width={width}
      height={height}
      alt={t('photoAlt')}
      loading="lazy"
      className={`${FRAME} object-cover`}
    />
  );
}
