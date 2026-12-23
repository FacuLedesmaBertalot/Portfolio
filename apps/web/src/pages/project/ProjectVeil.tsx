export function ProjectVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 lg:hidden">
      <div className="absolute inset-x-0 top-[calc(var(--city-h)-6rem)] bottom-0 bg-[linear-gradient(to_bottom,transparent,var(--canvas)_6rem)]" />
    </div>
  );
}
