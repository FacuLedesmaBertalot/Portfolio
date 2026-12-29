export function HeroVeil() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 max-md:hidden">
      <div className="absolute inset-0 bg-radial-[ellipse_110%_55%_at_45%_40%] from-canvas via-canvas/90 to-transparent lg:bg-radial-[ellipse_54%_50%_at_28%_48%] dark:opacity-50" />
      <div className="absolute inset-0 bg-grain opacity-[0.07] mask-[linear-gradient(to_bottom,transparent,black_35%,black_70%,transparent)] dark:opacity-[0.09] dark:invert" />
    </div>
  );
}
