import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { Container } from '@/components/ui/Container';
import { projects } from '@/data/projects/projects';
import { BackToProjects } from '@/pages/project/BackToProjects';
import { ProjectOverview } from '@/pages/project/ProjectOverview';

export function ProjectPage() {
  const { slug } = useParams();
  const { t } = useTranslation('projects');
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  return (
    <main id="main" className="flex-1 py-10 md:py-16">
      <Container>
        <div className="max-w-2xl space-y-6">
          <BackToProjects />
          {project ? (
            <ProjectOverview project={project} />
          ) : (
            <h1 className="text-3xl font-semibold text-ink">{t('detail.notFound')}</h1>
          )}
        </div>
      </Container>
    </main>
  );
}
