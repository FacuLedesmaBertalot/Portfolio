import { Container } from '@/components/ui/Container';

export function GateVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-[calc(var(--gate-h)-1.5rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_1.5rem)] lg:hidden" />
      <Container className="relative hidden lg:block">
        <div className="absolute top-0 right-[-50vw] left-[calc(40%-6rem)] h-96 bg-[linear-gradient(to_right,transparent,var(--canvas)_7rem)] mask-[linear-gradient(to_bottom,transparent,black_5rem,black_55%,transparent)]" />
      </Container>
    </div>
  );
}
