import { Maximize2 } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocalized } from '@/hooks/i18n/useLocalized';
import { cx } from '@/lib/ui/cx';
import { focusRing } from '@/lib/ui/focusRing';
import { ProjectThumbnail } from '@/sections/projects/ProjectThumbnail';
import type { Project } from '@/types/projects';

const ProjectShotViewer = lazy(async () => ({
  default: (await import('@/pages/project/ProjectShotViewer')).ProjectShotViewer,
}));

type ProjectShotProps = Pick<Project, 'title' | 'image'>;

const expandHint =
  'absolute right-2 bottom-2 grid size-9 place-items-center rounded-md bg-surface/90 text-ink shadow-raised transition-opacity duration-150 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:opacity-100';

export function ProjectShot({ title, image }: Readonly<ProjectShotProps>) {
  const { t } = useTranslation('projects');
  const name = useLocalized()(title);
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="relative rounded-md shadow-raised transition-transform duration-150 ease-out has-[>button:active]:scale-[0.99] motion-reduce:transition-none">
        <ProjectThumbnail image={image} />
        {image && (
          <button
            type="button"
            onClick={() => {
              setOpen(true);
            }}
            aria-label={t('detail.zoomLabel', { title: name })}
            aria-haspopup="dialog"
            className={cx('group absolute inset-0 cursor-zoom-in rounded-md', focusRing)}
          >
            <span aria-hidden className={expandHint}>
              <Maximize2 size={18} />
            </span>
          </button>
        )}
      </div>
      {image && open && (
        <Suspense fallback={null}>
          <ProjectShotViewer
            title={name}
            image={image}
            onClose={() => {
              setOpen(false);
            }}
          />
        </Suspense>
      )}
    </>
  );
}
