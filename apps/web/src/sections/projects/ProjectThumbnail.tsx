import { CodeXml } from 'lucide-react';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import type { ProjectImage } from '@/types/projects';

interface ProjectThumbnailProps {
  image?: ProjectImage;
}

export function ProjectThumbnail({ image }: Readonly<ProjectThumbnailProps>) {
  const localized = useLocalized();

  return (
    <div className="grid aspect-video place-items-center overflow-hidden rounded-md bg-sunken">
      {image ? (
        <img
          src={image.src}
          alt={localized(image.alt)}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      ) : (
        <CodeXml size={40} aria-hidden className="text-ink-muted" />
      )}
    </div>
  );
}
