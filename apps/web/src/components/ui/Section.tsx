import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: Readonly<SectionProps>) {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-16 py-16 md:py-24">
      <Container>
        <SectionTitle id={titleId} className="mb-10 md:mb-14">
          {title}
        </SectionTitle>
        {children}
      </Container>
    </section>
  );
}
