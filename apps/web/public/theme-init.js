// Aplica el tema antes del primer pintado, para evitar el parpadeo claro -> oscuro.
//
// Es un script clásico y bloqueante (se carga desde el <head> de index.html): un módulo se
// difiere y llegaría tarde. Vive en public/ para que Vite lo copie tal cual.
//
// Misma regla que src/lib/theme.ts: la elección guardada gana; si no hay, el sistema.
// Si cambia una, cambia la otra (la clave `theme` y la clase `dark` también).
(function () {
  let stored = null;
  try {
    stored = localStorage.getItem('theme');
  } catch {
    // Storage bloqueado: se sigue al sistema.
  }
  const dark =
    stored === 'dark' ||
    (stored !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
})();
