/** Une clases de Tailwind ignorando los valores vacíos (`false`, `null`, `undefined`, `''`). */
export function cx(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
