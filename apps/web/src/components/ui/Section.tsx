import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { cx } from '@/lib/ui/cx';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, children, className }: Readonly<SectionProps>) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cx('scroll-mt-16 py-16 md:py-24', className)}
    >
      <Container>
        <SectionTitle id={titleId} className="mb-10 md:mb-14">
          {title}
        </SectionTitle>
        {children}
      </Container>
    </section>
  );
}
