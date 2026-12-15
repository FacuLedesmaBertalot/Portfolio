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

| Escala                 | Rol      | Pasos     | Ancla                                                                |
| ---------------------- | -------- | --------- | -------------------------------------------------------------------- |
| `cloud` (Cloudy White) | Neutros  | 50 a 950  | `cloud-50` `#f8fafd` (fondo), `cloud-900` `#0d1a24` (texto)          |
| `sky` (Sky Blue)       | Primario | 50 a 900  | `sky-400` `#58c0f8` (botón), `sky-700` `#0069a0` (links)             |
| `amber` (Amber Red)    | Acento   | 50 a 900  | `amber-600` `#d5300a` (acento claro), `amber-400` `#fe7b60` (oscuro) |
| `ochre` (ocre)         | Dibujo   | 100 a 900 | `ochre-300` `#e3c697`, `ochre-400` `#ceab72` (el pasto del Hero)     |

`ochre` es el hermano cálido del ámbar (OKLCH, tono 80, poco croma). Es solo de la ilustración del Hero: nunca un rol ni un color de la UI.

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

| Token     | Tamaño                                     | Interlineado | Tracking | Uso                        |
| --------- | ------------------------------------------ | ------------ | -------- | -------------------------- |
| `display` | `clamp(2.125rem, 1.2rem + 4.6vw, 4.75rem)` | 1.02         | 0em      | Nombre del hero            |
| `4xl`     | `clamp(2.25rem, 1.6rem + 2.6vw, 3.5rem)`   | 1.1          | -0.025em | Títulos de sección         |
| `3xl`     | `clamp(1.75rem, 1.4rem + 1.4vw, 2.25rem)`  | 1.2          | -0.02em  | Subtítulos                 |
| `2xl`     | 1.5rem                                     | 1.3          | -0.015em | Títulos de tarjeta         |
| `xl`      | 1.25rem                                    | 1.45         | -0.01em  | Frase del hero, destacados |
| `lg`      | 1.125rem                                   | 1.6          | 0        | Bio y párrafos de lectura  |
| `base`    | 1rem                                       | 1.65         | 0        | Cuerpo                     |
| `sm`      | 0.875rem                                   | 1.55         | 0        | Metadatos, badges          |
| `xs`      | 0.8125rem                                  | 1.5          | 0        | Notas al pie               |

- El cuerpo no baja de 16 px y la medida de lectura se limita a 65 caracteres (`max-w-[65ch]`).
- `display` nunca pasa de 6rem y el tracking no baja de -0.04em. El del hero es 0: Bricolage Grotesque solo tiene eje de ancho hacia letras más angostas (`wdth` 75 a 100), así que "más ancho" se logra con el espaciado.
- Los títulos usan `text-wrap: balance` y los párrafos `pretty` (ya aplicado en `base.css`).
- Pendiente (no bloquea): una fuente de reemplazo con `size-adjust` para evitar el salto cuando carga la fuente web.

## Forma, elevación y movimiento

- **Radios:** `sm` 8 px, `md` 12 px, `lg` 16 px. Los contenedores usan `md` o `lg`; la píldora (`full`) es solo para controles chicos como los badges.
- **Elevación:** una sola sombra, `shadow-raised` (con desplazamiento y desenfoque; en oscuro se vuelve negra). Una tarjeta lleva borde o sombra, no ambos.
- **Movimiento:** salida exponencial (`ease-out-expo`). El cursor del typewriter parpadea a saltos (`animate-caret`). Con `prefers-reduced-motion` las animaciones y transiciones quedan prácticamente instantáneas (regla global en `base.css`).
- **Typewriter:** los tiempos por carácter y la lógica van en el componente del hero (M2-01), no en tokens. Con movimiento reducido, el texto aparece completo y sin cursor parpadeante.

### Parallax multicapa al hacer scroll

Regla para todas las secciones: el fondo decorativo puede tener capas que se mueven a distintas velocidades con el scroll, lo lejano más lento y lo cercano más rápido. El contenido (texto, botones, tarjetas, formularios) nunca se mueve con el parallax.

- **Cómo lo declara una sección:** `ParallaxScene` (`components/scene/ParallaxScene.tsx`) envuelve el fondo y cada `ParallaxLayer` declara su velocidad. La escena es `aria-hidden` y no recibe clics.

  ```tsx
  <section className="relative isolate">
    <ParallaxScene className="absolute inset-0 -z-10" range={40}>
      <ParallaxLayer speed={0.3}>{/* lo lejano */}</ParallaxLayer>
      <ParallaxLayer speed={0.1}>{/* lo cercano */}</ParallaxLayer>
    </ParallaxScene>
    {/* el contenido, afuera de la escena */}
  </section>
  ```

- **Velocidad (`speed`):** qué fracción del scroll se queda atrás la capa. 0 se mueve con la página; un valor negativo, más rápido que la página.

  | Plano                                | `speed`    |
  | ------------------------------------ | ---------- |
  | Cielo, lo más lejano                 | 0,3 a 0,45 |
  | Lejos                                | 0,2 a 0,35 |
  | Medio                                | 0,1 a 0,25 |
  | Cerca                                | 0 a 0,15   |
  | Primer plano que pasa delante (raro) | -0,15 a 0  |

- **Reposo (`rest`):** dónde la capa no está corrida. `center` (por defecto) para una sección del medio: en reposo cuando está centrada en la pantalla. `page-top` para el Hero. `page-bottom` para lo que va pegado al footer, que nunca llega al centro.
- **Tope (`range`):** cuántos píxeles se corre una capa como máximo (de 24 a 64 en las secciones; el Hero usa 360, porque sus capas solo bajan). Lo que dibuja cada capa tiene que sobrar al menos eso arriba y abajo (un `svg` con `overflow-visible` cuyas formas siguen por debajo, o `-inset-y-(--parallax-range)`), y la escena recorta: así nunca se ve un borde.
- **Cómo funciona** (`useScrollParallax`): un listener pasivo de `scroll` y `resize` agenda un `requestAnimationFrame`; en cada cuadro hay una sola lectura (`scrollY` o el `getBoundingClientRect` de la escena) y una sola escritura por capa (`transform: translate3d`). Nada de estado de React por cuadro ni variables CSS heredadas. `transform` va al compositor y se suma al `translate` del parallax del cursor.
- **Por qué JS y no `animation-timeline`:** las animaciones de CSS ligadas al scroll correrían fuera del hilo principal, pero no están en todos los navegadores, y con JS el mismo código respeta la pausa del Hero, la visibilidad de la sección y la de la pestaña. Si algún día el soporte es completo, se puede migrar sin cambiar la API.
- **Cuándo se mueve:** solo con la escena en pantalla (`useInView`) y la pestaña visible (`usePageVisible`); si no, las capas se congelan donde están. Con `prefers-reduced-motion` vuelven a su lugar y no se mueven más. En el Hero, el botón de pausa también lo congela.
- **Táctil:** el parallax del scroll funciona igual con el dedo (el del cursor no, porque no hay cursor). Mismas velocidades en todos los anchos.
- **Presupuesto:** solo `transform` (nunca `top`, `margin` ni `background-position`), de 3 a 5 capas por sección y una sola escena con parallax por pantalla. Medido en el Hero (Edge sin GPU real, no un teléfono): el parallax no agrega layouts ni pintados; suma unos 0,2 ms de estilo por cuadro en escritorio y menos de 1 ms con la CPU cuatro veces más lenta. Los pintados por cuadro que hay vienen de las animaciones CSS del paisaje, no del scroll.
- **Quién la usa hoy:** el Hero, con su propia versión (`useScrollParallax` sobre las 10 capas del fondo). `ParallaxScene` y `ParallaxLayer` esperan a la primera sección que los necesite; no hay una franja suelta de ejemplo. Las secciones que falten (Sobre mí, Stack, Proyectos, Certificados, CV, Contacto) declaran su fondo igual cuando existan. Está pensado para que, al sumarse, cada una pueda tener su propia escena del Señor de los Anillos; no se agrega nada a una sección solo para tener parallax.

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

El boceto es el de la idea inicial; el Hero real no tiene foto ni avatar (ver "Como quedó"). El nombre se escribe con el typewriter y el rol en mono se escribe después. La frase corta y los botones aparecen sin esperar a que termine la animación, para no retrasar la acción principal. "Descargar CV" usa el acento; "Ver proyectos", el primario.

**Como quedó (M2-01):** sin foto, sin avatar y sin terminal: una columna tipográfica a la izquierda (`lg:w-3/5`) y el paisaje de fondo. La terminal existe, pero vive en Sobre mí (ver más abajo).

- **Nombre** (`useHeroSequence`, `useTypingPlan`, `lib/typewriter/typing.ts`): "Facundo Ledesma Bertalot" se escribe una sola vez, con un error a propósito. Escribe "Facundo Ledesma Bertalpt" (55 ms por carácter), espera 450 ms, borra hasta "Facundo Ledesma Bertal" (32 ms por carácter) y lo corrige. El borrador vive en `hero.nameDraft` y tiene que cumplir dos reglas: cambiar **una sola letra**, y que esa letra mida casi lo mismo que la correcta (o/p difieren 0,006 em; u/y, 0,002 em). Lo que falta se dibuja invisible, así que el espacio está reservado desde el primer cuadro; si el borrador fuera más ancho que el nombre, o mezclara letras de los dos ("Ledemma"), el salto de línea cambiaría entre cuadros. Se verificó con "Ledezma" y con una transposición, y ambos fallaron.
- **Rol:** se escribe cuando termina el nombre y después rota en bucle: Full-Stack → Backend → Frontend → Full-Stack (cada uno queda 2,4 s). Solo se borra y se reescribe lo que cambia (en español queda "Desarrollador "; en inglés queda " Developer"). Los roles están en `data/hero/heroRoles.ts` y sus textos en `hero.role.<id>`. Va en mono con `tracking-wide`.
- **Cursor:** ámbar, fijo mientras se escribe y parpadeando en las pausas. Es un `span` en línea sin ancho: un `inline-block` abriría un lugar donde cortar la línea y el salto cambiaría según el cuadro.
- **Pausa (WCAG 2.2.2):** el botón de pausa (`MotionToggle`) detiene el rol y el fondo. También se frenan solos cuando el Hero sale de pantalla o la pestaña queda en segundo plano. Con movimiento reducido el botón no aparece, porque no hay nada que pausar.
- **Fondo** (`HeroBackdrop`, `MountainScene`, `SceneLayer`, `SceneDefs`, `SceneAtmosphere`, `VolcanoBody`, `VolcanoEffects`, `SceneGround`; la geometría en `lib/scene/mountainScene.ts`, `lib/scene/sceneGround.ts`, `lib/scene/sceneAtmosphere.ts`, `lib/scene/volcanoEffects.ts`, `lib/scene/sceneGeometry.ts` y `lib/scene/sceneStrokes.ts`): un paisaje en SVG propio pintado como una acuarela con pluma. Toma el lenguaje de las acuarelas de Alan Lee para _El Señor de los Anillos_ (la referencia fue su Minas Tirith): roca gris trabajada con trazos, nubes bajas que tapan las cumbres, una llanura de pasto seco en ocre con piedras oscuras y una perspectiva atmosférica fuerte. Es una ilustración original e inspirada en ese estilo, no una copia: no reproduce ninguna obra ni usa imágenes de la película. La ciudad no se dibujó: la figura central sigue siendo el volcán (el Monte del Destino), que ya era la silueta del Hero, y su resplandor ámbar sigue siendo el acento.
  - Capas (10 `svg` y el grano), de atrás hacia adelante: el cielo de Mordor (dos mantos de ceniza, ver abajo); nubes altas; las cadenas lejanas (una bruma casi borrada y dos moles a los costados del volcán); niebla y nubes que envuelven las cumbres de la derecha; las lomas del medio; el resplandor del cráter; la roca del volcán; lava, humo, brasas, niebla al pie y jirones que cruzan la falda; la llanura. Encima, un grano de papel (`bg-grain`) que se desvanece arriba y abajo.
  - **Cielo de Mordor** (`SkyMurk`, `lib/scene/skyMurk.ts`): no es un cielo despejado sino un techo de ceniza y niebla espesa que cubre todo el Hero. Son dos mantos de manchas anchas que se pisan (`hero-murk-ash`, `cloud-500` en claro y `cloud-700` en oscuro) con tintes de brasa (`amber-400` / `amber-800`) hacia el volcán, y una franja de resplandor bajo las cumbres (`HorizonGlow`) que sube con Backend y baja con Frontend. Están en `svg` propios, con la profundidad de lo más lejano (cursor 1 y 2, scroll 0,5 y 0,46) y se mueven casi sin verse. Es más espeso del lado del volcán; del lado del texto es más ralo.
  - **Claro y oscuro:** en claro es un día de ceniza (grises fríos, brasa rosada en el horizonte); en oscuro es la noche de la tierra negra (la ceniza casi negra, el resplandor rojizo bajo las nubes). Para que el texto siga leyéndose en claro, detrás de él hay un claro en la niebla (un degradé radial de `canvas`, solo en tema claro; en oscuro los grises ya son oscuros y el texto es claro). Por debajo de `lg`, donde el texto ocupa todo el ancho, ese claro es más ancho y la niebla se ve más al pie.
  - Perspectiva atmosférica: lo lejano es pálido, frío y liso; lo cercano, cálido, contrastado y con trazos.

    | Plano  | Claro                                                                                    | Oscuro (de noche)                                               | Detalle                                                                |
    | ------ | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------- |
    | Cielo  | lienzo `cloud-300` a `cloud-100` a `sky-100`; nubes `cloud-200` con la panza `cloud-400` | lienzo `cloud-950` a `cloud-900` a `sky-900`; nubes `cloud-800` | manchas suaves que se pisan                                            |
    | Lejos  | `sky-200` a `sky-100`, que se funde en la bruma                                          | `cloud-800` a `cloud-950`                                       | sin trazos; manchas frías solo en la mole derecha                      |
    | Medio  | `cloud-200` a `ochre-100`                                                                | `cloud-800` a `cloud-900`                                       | sombreado leve, solo del lado del volcán                               |
    | Volcán | `cloud-400` a `cloud-300` a `ochre-200`; sombra `cloud-500`                              | `cloud-800` a `ochre-900`; sombra `cloud-950`                   | canaletas, cara en sombra, lascas, sombreado a lápiz y grietas         |
    | Frente | `ochre-200` a `ochre-400`; piedras `cloud-700`                                           | `ochre-900` a `ochre-800`; piedras `cloud-800`                  | miles de briznas, pinceladas secas, manchas de pasto y un camino claro |

  - Acuarela sin filtros: nada de `feTurbulence` ni `feDisplacementMap`, que cuestan al pintar y en el teléfono se notan. El efecto sale de aguadas en degradé (cada forma va de su tono arriba a la bruma abajo), manchas de agua (`blooms`: formas blandas recortadas a la forma que pintan), el filo de la roca oscurecido (el agua que se junta en el borde), filos irregulares (`roughen`) y trazos de pluma en un solo `path` por grupo: sombreado en grupos de 3 a 5 líneas (`hatch`), grietas (`gullies`), lascas (`shards`), briznas (`grass`) y pinceladas secas (`streaks`). Todo con semilla fija: el dibujo es siempre el mismo.
  - El borde de la hoja: abajo la acuarela se desvanece en el papel (un degradé al color del lienzo y un borde irregular), así el Hero se funde con lo que sigue. Por eso la capa de la llanura va con la página en el scroll: el borde queda siempre al pie.
  - Colores: solo tokens. El ámbar es lo único encendido (lava, brasas y resplandor) y el celeste tiñe el cielo y la niebla. En oscuro es el mismo paisaje de noche: roca casi negra con trazos tenues, pasto ocre apagado y la lava como única luz fuerte. El cambio de tema es puro CSS: cada parada de un degradé toma el color de su propia clase (`currentColor`).
  - Las capas quietas (lejos, medio, roca, llanura) no comparten `svg` con nada animado: se pintan una vez y el parallax solo las mueve. Cuando algo se anima, solo se repinta su capa.
  - Animación (solo `transform` y `opacity`, con CSS): el resplandor del cráter respira (3,4 s), las vetas de lava vacilan a ritmos distintos, sube humo inclinado por el viento (9 bocanadas de 10 a 15 s), salen brasas (6, de 5 a 7,4 s) y las nubes y la niebla van y vienen muy despacio (de 38 a 100 s, en sentidos opuestos). Las duraciones están desfasadas para que nunca se repita el mismo cuadro.
  - Parallax con el cursor (`usePointerParallax`): las capas se corren en sentido contrario al cursor, más cuanto más cerca (3, 6, 8, 10, 16 y 24 px), con la propiedad `translate`; el eje vertical se mueve el 40 %. En táctil no hay.
  - Parallax con el scroll (`useScrollParallax`, reposo `page-top`): cada capa se queda atrás una fracción del scroll: nubes 0,42, lejos 0,36, niebla 0,30, medio 0,24, volcán 0,14 y llanura 0. Lo lejano se hunde detrás de lo cercano y el texto se mueve normal. Usa `transform`, así se suma al `translate` del cursor sin pisarlo. Tope: 360 px (ver "Parallax multicapa al hacer scroll").
  - El rol cambia la luz: Backend es forja (el resplandor y la lava al máximo, sin amanecer), Frontend es amanecer (resplandor bajo y cielo más celeste), Full-Stack queda en el medio. La transición es de 700 ms.
  - Encuadre: el volcán está a la derecha. Desde `lg` el paisaje llena el ancho, mide el 54 % del Hero y recorta los costados. Por debajo se dibuja entero y se corre para que el volcán quede a la vista; su alto es la variable `--scene-h` (`clamp(14rem, 40vw, 26rem)`), que el Hero reserva como padding inferior: el texto nunca queda sobre las montañas. Ahí el humo también sube menos (`--smoke-rise`).
  - Pausa y movimiento reducido: con el botón de pausa, o cuando el Hero sale de pantalla o la pestaña queda en segundo plano, se congelan las animaciones y los dos parallax (las capas quedan donde están). Con movimiento reducido el paisaje queda quieto, sin humo ni brasas y sin ningún parallax.
  - Contraste: el texto del Hero mide 4,5:1 o más sobre el paisaje en claro y oscuro (mínimos: nombre 15,2, rol 5,0, frase 4,6, íconos 5,0), medido en 17 combinaciones de pantalla y tema, de 320 a 1920 px, con los tres roles. Nubes, manchas y trazos van del lado del volcán; lo que queda detrás del texto en pantallas anchas (la mole izquierda, la bruma, las lomas) es liso y pálido (oscuro, de noche).
- **Color:** el celeste ya no queda solo en el botón: es el rol (`text-link`), el cielo y la niebla; el ámbar es el cursor y la lava del volcán; el ocre, solo el pasto del dibujo.
- **Entrada del resto** (`animate-rise`, curva `ease-out-expo`): la frase, los botones y los perfiles suben mientras aparecen, solapados con el typewriter. Cada uno con recorrido, duración y demora distintos, para que se lea como una ola y no como un metrónomo.
- **Tamaño del nombre:** el token `display` bajó a `clamp(2.125rem, 1.2rem + 4.6vw, 4.75rem)`. Con el nombre completo, "Facundo Ledesma" quedaba justo en el borde de la columna y el salto de línea cambiaba entre cuadros. Se verificó de 300 a 1600 px, una vez cargada la fuente. A 320 px el nombre ocupa tres líneas, siempre tres.
- **Movimiento reducido:** el nombre y el rol aparecen completos; sin cursor, sin rotación y con el paisaje quieto.
- **"Descargar CV"** está armado pero oculto (`data/site/cv.ts`, `available: false`) hasta que exista el PDF en M5. **"Ver proyectos"** apunta a `#projects`, que existe desde M3.
- Los textos viven en el namespace `hero`; las etiquetas de los links sociales, compartidas con el footer, en `social`.
- **Terminal guardada para Sobre mí** (`components/typewriter/TerminalWindow`, `data/about/terminal.ts`, textos en el namespace `about`): una ventana decorativa (`aria-hidden`) que "ejecuta" `whoami`, `cat stack.txt` y `./status.sh` cuando su prop `ready` pasa a `true` (por ejemplo, al entrar en pantalla). Reserva su alto desde el principio, así no empuja nada. No se usa en ningún lado hasta M2-02. El estado "Disponible para nuevos proyectos" es un texto editable.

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
