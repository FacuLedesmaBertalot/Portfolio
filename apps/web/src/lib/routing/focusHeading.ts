export function focusHeading(sectionId: string): void {
  const heading =
    document.getElementById(`${sectionId}-title`) ?? document.querySelector<HTMLElement>('main h1');
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}
