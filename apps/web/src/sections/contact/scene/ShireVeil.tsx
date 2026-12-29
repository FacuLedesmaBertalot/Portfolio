import { Container } from '@/components/ui/Container';

export function ShireVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[calc(var(--shire-h)-1.5rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_1.5rem)] lg:hidden" />
      <Container className="relative hidden lg:block">
        <div className="absolute top-[calc(var(--shire-vista)-3.5rem)] -left-52 h-72 w-[52rem] bg-[radial-gradient(closest-side,var(--canvas),transparent)] opacity-90" />
      </Container>
    </div>
  );
}
