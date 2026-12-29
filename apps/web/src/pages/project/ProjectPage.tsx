import { lazy, useEffect } from 'react';
import { useParams } from 'react-router';
import { ScenePlace } from '@/components/scene/relay/ScenePlace';
import { SceneStage } from '@/components/scene/relay/SceneStage';
import { Container } from '@/components/ui/Container';
import { projects } from '@/data/projects/projects';
import { detailPlaces } from '@/data/scene/places';
import { cx } from '@/lib/ui/cx';
import { ProjectNotFound } from '@/pages/project/ProjectNotFound';
import { ProjectOverview } from '@/pages/project/ProjectOverview';
import { ProjectVeil } from '@/pages/project/ProjectVeil';
import { CITY_STRIP_TALL } from '@/sections/projects/scene/cityStrip';

const CityBackdrop = lazy(async () => ({
  default: (await import('@/sections/projects/scene/CityBackdrop')).CityBackdrop,
}));

export function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  return (
    <SceneStage places={detailPlaces}>
      <main
        id="main"
        className={cx(
          'relative isolate flex-1 overflow-clip pt-(--city-h) pb-16 lg:pt-12 lg:pb-24',
          CITY_STRIP_TALL,
        )}
      >
        <ScenePlace id="minas-tirith">
          <CityBackdrop strip={CITY_STRIP_TALL} />
        </ScenePlace>
        <ProjectVeil />
        <Container>
          {project ? <ProjectOverview project={project} /> : <ProjectNotFound />}
        </Container>
      </main>
    </SceneStage>
  );
}
