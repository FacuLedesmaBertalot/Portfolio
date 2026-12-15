# Identidad visual

Decisiones de M1-01. Los valores viven en `apps/web/src/styles/theme.css` (tokens) y `base.css` (estilos base); este documento explica por qué.

## Dirección

Un portfolio claro, aireado y técnico, sin ruido. Tres colores con roles fijos y una sola animación protagonista: el hero se escribe solo, como una máquina de escribir.

- **Cloudy White** es el fondo y los neutros, con un tinte frío (no grises puros).
- **Sky Blue** es el color de la acción: botones primarios, links y foco.
- **Amber Red** es el acento y se usa poco: el cursor del typewriter, el botón de CV y detalles puntuales. Si aparece en todos lados, deja de acentuar.
- El modo claro es la base. El oscuro se compone aparte (no es el claro invertido) y se activa con la clase `dark` en `<html>` (M1-04, ver "Modo oscuro").

Referencias de criterio: las skills `impeccable`, `design-taste-frontend` y `emil-design-eng`, con sus listas de cosas a evitar (eyebrows sobre los títulos, tarjetas iguales como estructura de página, texto con degradé, sombras duras, íconos que son emoji).

## Color

Escalas en OKLCH pasadas a hex, con la luminosidad pareja entre escalas y menos saturación en los extremos. `--color-*: initial` borra la paleta por defecto de Tailwind: solo existen estos colores.

| Escala                 | Rol      | Pasos    | Ancla                                                                |
| ---------------------- | -------- | -------- | -------------------------------------------------------------------- |
| `cloud` (Cloudy White) | Neutros  | 50 a 950 | `cloud-50` `#f8fafd` (fondo), `cloud-900` `#0d1a24` (texto)          |
| `sky` (Sky Blue)       | Primario | 50 a 900 | `sky-400` `#58c0f8` (botón), `sky-700` `#0069a0` (links)             |
| `amber` (Amber Red)    | Acento   | 50 a 900 | `amber-600` `#d5300a` (acento claro), `amber-400` `#fe7b60` (oscuro) |

### Roles (lo que usan los componentes)

Los componentes usan solo estos nombres (`bg-canvas`, `text-ink`, `bg-primary`...), nunca las escalas directo. El modo oscuro remapea los roles y los componentes no cambian.

| Rol                       | Claro                   | Oscuro                    |
| ------------------------- | ----------------------- | ------------------------- |
| `canvas` (fondo)          | `cloud-50`              | `cloud-950`               |
| `surface` (tarjetas)      | blanco                  | `cloud-900`               |
| `sunken` (zonas hundidas) | `cloud-100`             | `cloud-800`               |
| `ink` (texto)             | `cloud-900`             | `cloud-50`                |
| `ink-muted` (secundario)  | `cloud-600`             | `cloud-400`               |
| `line` (separadores)      | `cloud-200`             | `cloud-800`               |
| `line-strong` (controles) | `cloud-500`             | `cloud-500`               |
| `primary` / `on-primary`  | `sky-400` / `cloud-900` | `sky-400` / `cloud-950`   |
| `link`                    | `sky-700`               | `sky-300`                 |
| `accent` / `on-accent`    | `amber-600` / blanco    | `amber-400` / `cloud-950` |
| `focus`                   | `sky-700`               | `sky-300`                 |

### Contraste (WCAG AA: texto 4.5, texto grande y controles 3)

| Par                                             | Claro | Oscuro |
| ----------------------------------------------- | ----- | ------ |
| `ink` sobre `canvas`                            | 16.9  | 18.6   |
| `ink-muted` sobre `canvas`                      | 6.2   | 8.4    |
| `link` sobre `canvas`                           | 5.7   | 11.7   |
| `on-primary` sobre `primary`                    | 8.7   | 9.5    |
| `on-accent` sobre `accent`                      | 4.9   | 7.6    |
| `accent` como texto sobre `canvas`              | 4.7   | 7.6    |
| `line-strong` sobre `canvas` (borde de control) | 3.8   | 4.9    |
| `focus` sobre `canvas`                          | 5.7   | 11.7   |

Los mismos pares sobre `surface` (tarjetas) y `sunken` (franjas, hover) también cumplen en ambos modos, salvo uno: `accent` como texto sobre `sunken` en claro da 4.46. Todos se revisaron con WCAG 2.x al cerrar M1-04.

Reglas que salen de esa tabla:

- `sky-400` es un fondo de botón, nunca un color de texto: sobre `canvas` da 2.5, no alcanza. El texto azul es `link` (`sky-700`).
- `primary` sobre `canvas` en claro da 1.95: sirve de fondo de un botón con texto, no como línea o indicador suelto. Un indicador de estado usa `link`.
- `accent` no se usa como texto sobre `sunken` en modo claro (4.46). Sobre `canvas` y `surface` sí.
- `line` es decorativo (1.4). El borde de un input o un botón secundario usa `line-strong`.
- No comunicar nada solo con color: un estado lleva además texto o ícono.

### Modo oscuro

- **Activación:** la clase `dark` en `<html>` remapea los roles (`theme.css`); los componentes no repiten estilos con `dark:`. La variante `dark:` de Tailwind existe (`@custom-variant`) para el caso raro de un estilo que no sea un rol.
- **Qué tema se usa:** la elección guardada en `localStorage` (clave `theme`, valores `light` o `dark`); si nunca eligió, `prefers-color-scheme`, y mientras no elija sigue los cambios del sistema.
- **Sin parpadeo:** `public/theme-init.js` (un script clásico y bloqueante, cargado desde el `<head>`) aplica la clase antes del primer pintado. No es un módulo porque se diferiría y volvería el parpadeo. Su lógica es la misma que `lib/theme.ts`: si cambia una, cambia la otra. `index.html` no lleva código, solo referencias.
- **Botón:** `ThemeToggle` en la navbar, visible también en mobile. Es un botón de estado: el nombre no cambia ("Modo oscuro") y `aria-pressed` indica si está activo. El ícono muestra la acción (luna en claro, sol en oscuro).

## Tipografía

Tres roles, tres familias variables autoalojadas con `@fontsource-variable` (sin pedirle nada a Google en cada visita, sin salto de layout por una fuente externa).

| Rol            | Familia             | Uso                                                   |
| -------------- | ------------------- | ----------------------------------------------------- |
| `font-display` | Bricolage Grotesque | Títulos (h1 a h4) y el nombre en el hero              |
| `font-sans`    | Instrument Sans     | Cuerpo, navegación, botones                           |
| `font-mono`    | Geist Mono          | El typewriter, el rol del hero y fragmentos de código |

La mono se reserva para el efecto máquina de escribir y para código: no se usa de adorno en el resto del sitio.

Alternativas si Bricolage no convence (cambiar `--font-display` y su import): Fraunces (serif con carácter, más editorial) o Geist (más neutra y técnica).

### Escala

| Token     | Tamaño                                    | Interlineado | Tracking | Uso                        |
| --------- | ----------------------------------------- | ------------ | -------- | -------------------------- |
| `display` | `clamp(2.75rem, 1.6rem + 5vw, 5.25rem)`   | 1.02         | -0.03em  | Nombre del hero            |
| `4xl`     | `clamp(2.25rem, 1.6rem + 2.6vw, 3.5rem)`  | 1.1          | -0.025em | Títulos de sección         |
| `3xl`     | `clamp(1.75rem, 1.4rem + 1.4vw, 2.25rem)` | 1.2          | -0.02em  | Subtítulos                 |
| `2xl`     | 1.5rem                                    | 1.3          | -0.015em | Títulos de tarjeta         |
| `xl`      | 1.25rem                                   | 1.45         | -0.01em  | Frase del hero, destacados |
| `lg`      | 1.125rem                                  | 1.6          | 0        | Bio y párrafos de lectura  |
| `base`    | 1rem                                      | 1.65         | 0        | Cuerpo                     |
| `sm`      | 0.875rem                                  | 1.55         | 0        | Metadatos, badges          |
| `xs`      | 0.8125rem                                 | 1.5          | 0        | Notas al pie               |

- El cuerpo no baja de 16 px y la medida de lectura se limita a 65 caracteres (`max-w-[65ch]`).
- `display` nunca pasa de 6rem y el tracking no baja de -0.04em.
- Los títulos usan `text-wrap: balance` y los párrafos `pretty` (ya aplicado en `base.css`).
- Pendiente (no bloquea): una fuente de reemplazo con `size-adjust` para evitar el salto cuando carga la fuente web.

## Forma, elevación y movimiento

- **Radios:** `sm` 8 px, `md` 12 px, `lg` 16 px. Los contenedores usan `md` o `lg`; la píldora (`full`) es solo para controles chicos como los badges.
- **Elevación:** una sola sombra, `shadow-raised` (con desplazamiento y desenfoque; en oscuro se vuelve negra). Una tarjeta lleva borde o sombra, no ambos.
- **Movimiento:** salida exponencial (`ease-out-expo`). El cursor del typewriter parpadea a saltos (`animate-caret`). Con `prefers-reduced-motion` las animaciones y transiciones quedan prácticamente instantáneas (regla global en `base.css`).
- **Typewriter:** los tiempos por carácter y la lógica van en el componente del hero (M2-01), no en tokens. Con movimiento reducido, el texto aparece completo y sin cursor parpadeante.

## Estilos del navegador que también son parte del diseño

Ya configurados en `base.css`: selección de texto con el celeste, cursor de escritura (`caret-color`) en el acento, anillo de foco de 2 px con desfasaje, color de la barra de scroll y `color-scheme` para que los controles nativos sigan el modo.

## Wireframes

Boceto de composición, no de estilo. Cada sección ocupa una o dos pantallas; la estructura cambia de una sección a otra, para que no se lea como una pila de tarjetas iguales.

### Hero

```
Desktop (1440)                                    Mobile (390)
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│ Facundo L.        Sobre mí Stack Proy… ES│EN │    │ Facundo L.   ES|EN ≡ │
│                                            │    │                      │
│  Facundo Ledesma|        ┌──────────┐      │    │  Facundo             │
│  > Desarrollador         │  foto /  │      │    │  Ledesma|            │
│    Full-Stack_           │  avatar  │      │    │  > Desarrollador     │
│                          │          │      │    │    Full-Stack_       │
│  Una frase corta que     └──────────┘      │    │                      │
│  dice qué hago.                            │    │  Frase corta.        │
│                                            │    │                      │
│  [Ver proyectos] [Descargar CV]  GH  IN    │    │  [Ver proyectos]     │
│                                            │    │  [Descargar CV]      │
└────────────────────────────────────────────┘    │  GH  IN              │
                                                  └──────────────────────┘
```

El nombre se escribe con el typewriter y el rol en mono se escribe después. La frase corta y los botones aparecen sin esperar a que termine la animación, para no retrasar la acción principal. "Descargar CV" usa el acento; "Ver proyectos", el primario.

### Sobre mí

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  Sobre mí                                  │    │  Sobre mí            │
│                                            │    │                      │
│  ┌──────────────┐   Bio en 2 o 3           │    │  ┌────────────────┐  │
│  │              │   párrafos, medida       │    │  │     imagen     │  │
│  │    imagen    │   de 65 caracteres.      │    │  └────────────────┘  │
│  │              │                          │    │  Bio…                │
│  └──────────────┘   UNCo · Experiencia     │    │  UNCo · Experiencia  │
│                     (línea de tiempo,      │    │                      │
│                      opcional)             │    │                      │
└────────────────────────────────────────────┘    └──────────────────────┘
```

### Stack técnico

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  Stack técnico                             │    │  Stack técnico       │
│                                            │    │                      │
│  Lenguajes      [TS] [JS] [SQL] ...        │    │  Lenguajes           │
│  Front-End      [React] [Tailwind] ...     │    │  [TS] [JS] [SQL]     │
│  Back-End       [Node] [Express] ...       │    │  Front-End           │
│  Databases      [PostgreSQL] ...           │    │  [React] [Tailwind]  │
│  Herramientas   [Git] [Docker] ...         │    │  …                   │
│  Aprendiendo    [ ... ]                    │    │                      │
└────────────────────────────────────────────┘    └──────────────────────┘
```

Filas con la etiqueta a la izquierda y los badges a la derecha (no una grilla de tarjetas iguales). En mobile la etiqueta pasa arriba.

### Proyectos

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  Proyectos            [Todos|Web|API|…]    │    │  Proyectos           │
│                                            │    │  [Todos ▾]           │
│  ┌──────────────────┐  ┌───────┐ ┌───────┐ │    │  ┌────────────────┐  │
│  │ destacado (2x)   │  │ card  │ │ card  │ │    │  │ destacado      │  │
│  │ imagen + badges  │  └───────┘ └───────┘ │    │  └────────────────┘  │
│  │ [Código] [Demo]  │  ┌───────┐ ┌───────┐ │    │  ┌────────────────┐  │
│  └──────────────────┘  │ card  │ │ card  │ │    │  │ card           │  │
│                        └───────┘ └───────┘ │    │  └────────────────┘  │
└────────────────────────────────────────────┘    └──────────────────────┘
```

El primer proyecto destacado ocupa más lugar; el resto va en una grilla de 1, 2 o 3 columnas según el ancho.

### Certificados

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  Certificados              [Emisor ▾]      │    │  Certificados        │
│                                            │    │                      │
│  2026  Título del certificado     Emisor   │    │  2026                │
│        skill · skill        [Ver credencial]│   │  Título              │
│  ────────────────────────────────────────  │    │  Emisor · skills     │
│  2025  Título del certificado     Emisor   │    │  [Ver credencial]    │
│        skill · skill        [Ver credencial]│   │  ──────────────────  │
│  [Ver más]                                 │    │  [Ver más]           │
└────────────────────────────────────────────┘    └──────────────────────┘
```

Lista cronológica en filas con separadores, no tarjetas: se lee como un historial y escala bien a muchos certificados. La vista ampliada del certificado abre en un modal (M4-04).

### Descargar CV

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  CV                                        │    │  CV                  │
│  Una línea de contexto.   [Descargar CV ↓] │    │  Una línea.          │
│                           PDF · idioma     │    │  [Descargar CV ↓]    │
│                           activo           │    │  PDF · idioma activo │
└────────────────────────────────────────────┘    └──────────────────────┘
```

Es una franja corta, en `sunken`, entre Certificados y Contacto. Descarga la versión del idioma activo.

### Contacto

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  Contacto                                  │    │  Contacto            │
│                                            │    │                      │
│  Texto breve          Nombre  [__________] │    │  Texto breve         │
│  GitHub · LinkedIn    Email   [__________] │    │  GitHub · LinkedIn   │
│  Email                Mensaje [__________] │    │  Nombre  [________]  │
│                               [__________] │    │  Email   [________]  │
│                       [Enviar mensaje]     │    │  Mensaje [________]  │
│                                            │    │  [Enviar mensaje]    │
└────────────────────────────────────────────┘    └──────────────────────┘
├─ Footer: GitHub · LinkedIn · Email · © año ─┤
```

Cada error de validación va debajo de su campo, con texto y no solo color. Los campos usan `line-strong` para el borde.

## Cómo usar los tokens

- Color: solo roles (`bg-canvas`, `text-ink`, `text-link`, `bg-primary`...). Si falta un rol, se agrega en `theme.css`; no se usa un hex suelto ni una escala directo en un componente.
- Tipografía: solo la escala (`text-base`, `text-4xl`, `text-display`) y las tres familias.
- Radios y sombra: `rounded-md`, `rounded-lg`, `shadow-raised`.
- Si un valor se repite tres veces y no es un token, se agrega al tema (DRY); no se anticipa.
