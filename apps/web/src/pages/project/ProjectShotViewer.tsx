import { useId } from 'react';
import { Modal } from '@/components/ui/Modal';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import type { ProjectImage } from '@/types/projects';

interface ProjectShotViewerProps {
  title: string;
  image: ProjectImage;
  onClose: () => void;
}

export function ProjectShotViewer({ title, image, onClose }: Readonly<ProjectShotViewerProps>) {
  const localized = useLocalized();
  const titleId = useId();

  return (
    <Modal labelledBy={titleId} size="wide" onClose={onClose}>
      <header className="shrink-0 border-b border-line py-3 pr-14 pl-4">
        <h2 id={titleId} className="text-base leading-snug font-semibold text-pretty text-ink">
          {title}
        </h2>
      </header>
      <div className="min-h-0 flex-1 overflow-auto bg-sunken">
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={localized(image.alt)}
          decoding="async"
          className="block aspect-video w-full object-contain max-sm:h-[60svh] max-sm:w-auto max-sm:max-w-none"
        />
      </div>
    </Modal>
  );
}
