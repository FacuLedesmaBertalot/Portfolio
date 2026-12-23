import { ProjectThumbnail } from '@/sections/projects/ProjectThumbnail';
import type { ProjectImage } from '@/types/projects';

export function ProjectShot({ image }: Readonly<{ image?: ProjectImage }>) {
  return (
    <div className="rounded-md shadow-raised">
      <ProjectThumbnail image={image} />
    </div>
  );
}
