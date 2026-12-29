import { Container } from '@/components/ui/Container';

export function CityVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[calc(var(--city-h)-1.5rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_1.5rem)] lg:hidden" />
      <Container className="relative hidden lg:block">
        <div className="absolute top-[calc(var(--city-vista)-1.5rem)] -left-52 h-72 w-[48rem] bg-[radial-gradient(closest-side,var(--canvas),transparent)] opacity-85" />
      </Container>
    </div>
  );
}
