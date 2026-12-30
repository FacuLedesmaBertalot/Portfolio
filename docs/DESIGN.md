# Identidad visual

Decisiones de M1-01. Los valores viven en `apps/web/src/styles/theme.css` (tokens) y `base.css` (estilos base); este documento explica por qué.

## Dirección

Un portfolio claro, aireado y técnico, sin ruido. Tres colores con roles fijos y una sola animación protagonista: el hero se escribe solo, como una máquina de escribir.

- **Cloudy White** es el fondo y los neutros, con un tinte frío (no grises puros).
- **Sky Blue** es el color de la acción: botones primarios, links y foco.
- **Amber Red** es el acento y se usa poco: el cursor del typewriter y detalles puntuales. El botón de CV no lo usa: el rojo pleno junto al celeste de "Ver proyectos" competía con él. Si aparece en todos lados, deja de acentuar.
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

`flame` (`flame-300` `#ffd23f`, `flame-400` `#ffab0f`, `flame-500` `#ff7a00`) es un naranja encendido para el Ojo de Barad-dûr. En la UI solo lo usa el link "Ver detalles" de las tarjetas en modo oscuro (`flame-500`); en claro va en `accent` (Amber Red), porque el naranja no llega al contraste AA sobre blanco.

`ochre` es el hermano cálido del ámbar (OKLCH, tono 80, poco croma). Es solo de la ilustración del Hero: nunca un rol ni un color de la UI.

`moss` (`moss-100` `#eaf3d6` a `moss-900` `#1b2411`) es el verde de la Comarca: OKLCH con tono 122 a 128 y la misma luminosidad que `ochre`. Tampoco es un color de la UI.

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

### Idioma y navbar

- **Selector** (`LanguageSwitcher`): un solo botón con la sigla del idioma en que está la página ("ES" en español, "EN" en inglés); al pulsarlo cambia al otro y cursor `pointer`. El nombre accesible empieza con la sigla ("ES: cambiar idioma a inglés"). La primera vez se usa el idioma del navegador (si no es español ni inglés, español) y la elección queda en `localStorage`.
- **Corte de la navbar:** los enlaces y el selector se ven desde `lg`; por debajo van en el menú hamburguesa. Con `md`, los cinco enlaces se partían en dos líneas a 768 px.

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

### Relevo de escenas al hacer scroll

El fondo de la página es un solo viaje por la Tierra Media. Cada sección tiene su lugar, y una sola cámara pasa de un lugar al siguiente guiada por el scroll: entre dos secciones no hay un fundido ni un corte, hay un movimiento de cámara en profundidad. El contenido (texto, botones, tarjetas, formularios) nunca se mueve con la cámara: scrollea normal por encima.

| Orden | Sección       | Lugar                            | Estado         |
| ----- | ------------- | -------------------------------- | -------------- |
| 0     | Hero          | Monte del Destino (`mount-doom`) | hecho (M2-01)  |
| 1     | Sobre mí      | Barad-dûr (`barad-dur`)          | hecho (M2-02)  |
| 2     | Stack técnico | La Puerta Negra (`black-gate`)   | hecho (M10-03) |
| 3     | Proyectos     | Minas Tirith (`minas-tirith`)    | hecho (M3-03)  |
| 4     | Certificados  | Rivendel (`rivendel`)            | hecho (M4-03)  |
| 5     | Contacto      | La Comarca (`shire`)             | hecho (M6-02)  |

- **El detalle de proyecto** (`/projects/:slug`, M11) no es parte del relevo: reutiliza Minas Tirith como fondo fijo, con un `SceneStage` de un solo lugar (`detailPlaces` en `places.ts`, que `SceneStage` recibe por prop). La escena se dibuja una sola vez, en M3-03. El CV no tiene escena propia: es un botón, no una sección.
- **El viaje** (`data/scene/places.ts`): la lista ordenada de lugares, cada uno con la sección que lo trae y su marco. Sumar un lugar es agregarlo ahí, en el orden de su sección, y dibujarlo en la sección dentro de `<ScenePlace id="...">`. Los lugares que ya están no se tocan.
- **La dirección** (`CAMERA_MOVE`, un solo valor): `pull-back` (la de hoy) hace que al bajar la cámara retroceda: el lugar que se deja se achica hacia el horizonte del que llega, y el que llega entra grande desde el frente y los bordes y se acomoda en su sitio. Al subir, la cámara vuelve a avanzar por el mismo camino. `fly-in` invierte el viaje entero (el que se deja crece y pasa de largo; el que llega crece desde el fondo), sin tocar las escenas.
- **El escenario** (`SceneStage`, en `App`): una capa fija detrás de toda la página, debajo de la navbar (`fixed top-16`, `aria-hidden`, sin clics), con un marco por lugar. Cada sección monta su escena en su marco con `ScenePlace` (un portal). El marco `section` es la sección misma (el Hero: el paisaje sube con él hasta que su borde de abajo llega al de la pantalla); el marco `stage` es la pantalla (Sobre mí: la torre queda quieta en su sitio mientras se lee).
- **La pista** (`SceneRunway`, en `App`, antes de Sobre mí, de Stack, de Proyectos, de Certificados y de Contacto): un tramo de scroll vacío (`75svh`) en el que solo se ve el fondo mientras la cámara viaja, así el relevo dura casi dos pantallas de scroll y no una. Los enlaces de la navbar llevan a la sección, después de la pista: ahí la escena ya llegó.
- **El relevo** (`useSceneRelay`, `lib/scene/relay/`): hacia cada sección el relevo va de 0, con el borde de arriba de su pista en el borde de abajo de la pantalla (en el Hero, apenas se empieza a scrollear), a 1, con el borde de arriba de la sección bajo la navbar. La cámara es la suma de esos tramos (`at` = 0 en el Hero, 1 en Sobre mí, 1,5 a mitad de camino a Stack). Cada capa tiene una distancia en reposo `z` (1 es el plano de la escena; menos, más cerca). El lugar que se deja se aleja `gap` 2,2 en todo el tramo; el que llega recorre `approach` 0,9, menos, así entra durante la segunda mitad del tramo y no de golpe al final. Con la cámara corrida, la distancia es `z + gap · (at − lugar)` (o `approach`) y la escala, `z / distancia`: lo cercano cambia mucho y lo lejano poco, que es lo que hace leer la profundidad. Una capa demasiado grande se desvanece (escala de 1,9 a 1,3), una demasiado lejos se pierde en la niebla (distancia de 3,5 a 7, y 1,3 más lejos por cada lugar recorrido después del primero, `clearing`: así el Monte del Destino se sigue viendo detrás de la Puerta Negra) y lo que queda detrás de la cámara se oculta (`visibility: hidden`).
- **Un lugar que tapa a los anteriores** (`covers: true` en `places.ts`; hoy, Minas Tirith, Rivendel y la Comarca): su cielo es opaco y aparece durante el viaje, no al final (`cover`, del 12 % al 62 % del tramo). Lo que queda atrás se pierde en la bruma y, una vez tapado, deja de pintarse (`coveredBefore`). Sirve para cambiar de tierra: Mordor no se ve desde Gondor. En `places.ts` los demás lugares siguen dejando ver a los anteriores.
- **Anclajes**: cada lugar marca su punto de apoyo con `relayAnchor` (el pie del volcán; el pie de la torre), el punto que la cámara mira mientras llega con `relayFocus` (en Sobre mí, el Ojo: la torre crece alrededor de él y el Ojo se ve desde el principio, en vez de un muro cortado arriba) y dónde se posa el lugar anterior con `relayHorizon` (en Sobre mí, el horizonte a la izquierda de la torre). El lugar que se deja se achica alrededor de su anclaje y ese anclaje viaja hasta el horizonte del que llega: el Monte del Destino termina chico detrás de Barad-dûr. El viaje lateral arranca suave (primero se aleja, después se corre): si se corriera enseguida, el volcán pasaría por detrás de la frase del Hero mientras todavía se lee. Los lugares anteriores siguen al último, así que el viaje se acumula.
- **Cómo declara sus capas una escena** (`lib/scene/relay/relayAttrs.ts`): cada capa (un `svg` o un `div` que llena a su padre) lleva `relayProps(kind)`. `relayDepth({ z, compact })` la mueve en profundidad (`compact` es la distancia por debajo de `lg`; en mobile las cadenas del Hero se juntan en menos planos). `'still'` es lo que la cámara no aleja (ceniza, suelo, grano, luz ambiente): aparece y se va con un fundido, sin moverse, para que nunca se vea un borde al achicarse. `'backdrop'` es el fondo liso del lugar (el degradé del cielo): como `'still'`, pero mientras su lugar queda debajo del otro (al alejarse, el que se deja; al avanzar, el que llega) se queda entero, así en el fundido nunca se ve el lienzo. Todo lo visible de una escena tiene que ser una de estas capas: algo sin `data-relay` quedaría fijo y, con `fly-in`, taparía al lugar que llega. Las capas con distancia de un lugar pueden ir en un grupo (`relayGroup`, un `div` que llena el escenario): mientras el lugar llega se funde el grupo entero, no cada capa, así ninguna se ve a través de la que tiene delante (antes, la aguja se veía a través de la fortaleza). El grupo se funde en un tramo corto (`arrive`, de escala 1,8 a 1,55, más corto que el `enter` de cada capa), para que el lugar no se vea translúcido mientras crece; cada capa sigue moviéndose según su distancia.

  | Capa (Hero)           | `z` (`lg`) | `z` (mobile) |
  | --------------------- | ---------- | ------------ |
  | Degradé del cielo     | fondo      | fondo        |
  | Ceniza alta y baja    | quieta     | quieta       |
  | Nubes altas           | 3,2        | 2,6          |
  | Cadenas lejanas       | 2,6        | 2,6          |
  | Niebla de las cumbres | 2,2        | 2,6          |
  | Lomas del medio       | 1,6        | 1,25         |
  | Volcán                | 1,25       | 1,25         |
  | Llanura               | quieta     | quieta       |

  | Capa (Sobre mí)          | `z`   |
  | ------------------------ | ----- |
  | Cielo                    | fondo |
  | Cadena lejana            | 2,4   |
  | Aguja, Ojo y cuernos     | 1     |
  | Fortaleza, rocas, meseta | 0,85  |
  | Niebla del pie, peñascos | 0,55  |

  | Capa (Stack)                   | `z`   |
  | ------------------------------ | ----- |
  | Cielo                          | fondo |
  | Lomas                          | 2,2   |
  | Bruma de las lomas             | 1,7   |
  | Llano, muralla, las dos torres | 1     |
  | Peñasco y derrumbe             | 0,82  |
  | Niebla del valle               | 0,68  |
  | Rocas del primer plano         | 0,5   |

  | Capa (Proyectos)       | `z`   |
  | ---------------------- | ----- |
  | Cielo                  | fondo |
  | Nubes altas            | 3     |
  | Cadena lejana          | 2,6   |
  | Mindolluin y sus nubes | 1,9   |
  | Estribaciones, bruma   | 1,5   |
  | Llanura y ciudad       | 1     |
  | Bruma de la llanura    | 0,8   |
  | Pradera del frente     | 0,62  |
  | Rocas del primer plano | 0,5   |

- **Lo que no se ve en reposo:** al alejarse, una capa deja ver lo que en reposo queda fuera de la pantalla. Por eso las cadenas del Hero siguen con su reflejo a los costados y muy por debajo (`mirrored`, `ridge` con `taper`), sus aguadas quedan fijas en el tramo de antes (`Wash` con `span`, así en reposo se ven igual) y la aguada del volcán se desvanece debajo del llano (`hero-foot-mask`). La torre se dibuja entera, hasta su borde de roca, y al llegar no lo necesita; al alejarse hacia la Puerta Negra sí, por eso su cadena, su meseta y sus peñascos siguen mucho más allá de la pantalla, con las aguadas fijas (`TOWER_WASH`) y vetas en el suelo (`wasteStreaks`). Lo mismo la Puerta Negra hacia Minas Tirith: el peñasco y las rocas del frente siguen a los costados (`cliffRun`, `nearRun`), detrás de los que se ven en reposo, y el suelo oscuro del frente se aclara debajo de ellos (`NEAR_WASH`). Lo mismo Rivendel hacia la Comarca: la roca de los acantilados sigue a los costados y abajo (`beyond`), y los pilares del puente se pierden en la bruma (`certificates-abyss`). En mobile la escena es una franja, pero durante el relevo se ve toda la pantalla: el cielo que tapa (`covers`) la llena entera y los suelos llegan hasta abajo. No usar `<use>` para copiarlos: dentro de `<use>` no llega la clase `.dark` y las copias quedan claras de noche.
- **Cómo funciona:** un listener pasivo de `scroll` agenda un `requestAnimationFrame` y, con el scroll suave, la cámara se mueve en el mismo cuadro que la página (`onSmoothScroll`); en cada cuadro se leen las posiciones de las secciones y se escribe por capa `transform` (`translate3d` y `scale`, con origen en la esquina) y `opacity`, solo si cambiaron. Nada de estado de React por cuadro, nada de `top`, `filter` ni `background-position`. Las medidas (tamaños, anclajes) se toman de nuevo cuando cambia el tamaño del escenario o de una sección (`ResizeObserver`) o cuando una sección monta su escena (`MutationObserver`). Las capas llevan `will-change: transform, opacity` mientras están cerca (escala de 0,75 o más); las que ya se alejaron llevan solo `will-change: opacity`. Con la pista de `transform`, el navegador pinta la capa a tamaño nativo aunque se vea al 20 %, y entre tres lugares se agotaba la memoria de la GPU: desaparecían pedazos de la escena y hasta las tarjetas. Por lo mismo, los suelos se prolongan solo hasta donde la cámara los muestra (`FRAME`, `LAND_FRAME`), no más. Esto solo se ve con GPU real: hay que probar cada lugar nuevo scrolleando desde arriba, no en un navegador headless sin GPU. El primer cuadro se escribe antes de pintar (`useLayoutEffect`), así el lugar que todavía no llegó no se ve en reposo ni un cuadro. Medido en Edge sin GPU real (no un teléfono), recorriendo el relevo en 90 cuadros: no agrega layouts (uno por cuadro, igual que quieto, por las animaciones del paisaje) y suma un recálculo de estilo por cuadro, unos 2 ms en escritorio y unos 5 ms con la CPU cuatro veces más lenta.
- **Scroll suave** (`useSmoothScroll`, `lib/scroll/smoothScroll.ts`, con Lenis): la rueda del mouse no salta de a muescas: cada muesca llega a su destino en algo más de medio segundo, con un amortiguado que no depende de la tasa de cuadros (`lerp` 0,08). Se suaviza toda la página, no solo la cámara: si solo se amortiguara el fondo, el texto saltaría y quedarían desfasados. El scroll sigue siendo el del navegador: el teclado, la barra, el foco, los enlaces con `#` y el táctil (nativo) funcionan igual. Con movimiento reducido no se monta.
- **Medido con eventos de rueda** (Edge sin GPU real, 1920 × 1020, muescas de 100 px): antes cada muesca movía la cámara de golpe, hasta 0,105 del relevo en un solo cuadro, y el relevo entero pasaba en unas 10 muescas (en Chrome de Windows, con muescas más largas, 3 o 4). Ahora cada muesca la mueve como mucho 0,004 por cuadro, repartido en unos 0,6 s, y el relevo pide unas 20 muescas (unas 9 con muescas de 250 px).
- **El scroll es libre:** nada de scroll-jacking, de secciones trabadas ni de saltos. Es reversible: al subir, la cámara pasa por las mismas poses.
- **Saltos por enlaces** (`useAnchorFade`, `lib/scroll/anchorFade.ts`): a una sección que está a menos de dos pantallas y media el navegador desliza la página; a una más lejana, un fundido de 200 ms (View Transitions) va directo al destino, sin recorrer las escenas del medio (a esa velocidad cada cuadro avanzaba cientos de píxeles y se veía a tirones). La escena de destino se dibuja antes de mostrarla. Con movimiento reducido el salto es directo; sin soporte de View Transitions, el navegador desliza como siempre.
- **Cuándo se arma cada cosa:** las secciones debajo del Hero, después del primer pintado (`useBelowFold`), salvo al entrar con `#`, al volver del detalle, al recargar o al tocar un enlace antes. Cada escena, cuando su sección está cerca (`useNearViewport`) o de a una en ratos libres desde el primer gesto (mouse, toque, rueda o tecla, `useSceneWarmup`). Sin gestos ni cercanía no se dibuja.
- **Pausa automática:** no hay botón de pausa (Facundo pidió sacarlo). Con la pestaña oculta se congelan las animaciones de CSS de todas las escenas (`data-running` en el escenario) y el parallax del cursor. La única forma de frenar el paisaje es el movimiento reducido del sistema.
- **Movimiento reducido:** sin cámara. Cada lugar aparece y se va con un fundido, quieto y completo, mientras su sección entra.
- **Parallax del cursor:** sigue en el Hero, con `translate` sobre las capas (se suma al `transform` de la cámara sin pisarlo).
- **Contraste:** el texto del Hero y de Sobre mí mide 4,5:1 o más en el peor píxel de cada línea, en 10 pantallas de 320 a 1920 px (también 1024 × 600, 1366 × 650 y 1920 × 1020), en claro y oscuro, en 18 puntos del scroll: arriba, el relevo de 0 a 1 (pista incluida, más fino al final, cuando llega la torre), leyendo y al final de Sobre mí. El peor caso, medido de nuevo con la torre rehecha: 4,58, en claro (la fecha de Experiencia en 1440 px, a 0,9 del relevo).
- **Por qué JS y no `animation-timeline`:** las animaciones de CSS ligadas al scroll no están en todos los navegadores y la cámara necesita medir anclajes y secciones. Si algún día el soporte es completo, se puede migrar sin cambiar cómo se declaran las capas.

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

El boceto es el de la idea inicial; el Hero real no tiene foto ni avatar (ver "Como quedó"). El nombre se escribe con el typewriter y el rol en mono se escribe después. La frase corta y los botones aparecen sin esperar a que termine la animación, para no retrasar la acción principal. "Ver proyectos" es el único botón con relleno (primario); "Descargar CV" va en variante `soft`, un botón de apoyo.

**Como quedó (M2-01):** sin foto, sin avatar y sin terminal: una columna tipográfica a la izquierda (`lg:w-3/5`) y el paisaje de fondo. La terminal existe, pero hoy no se usa (ver más abajo).

- **Nombre** (`useHeroSequence`, `useTypingPlan`, `lib/typewriter/typing.ts`): "Facundo Ledesma Bertalot" se escribe una sola vez, con un error a propósito. Escribe "Facundo Ledesma Bertalpt" (55 ms por carácter), espera 450 ms, borra hasta "Facundo Ledesma Bertal" (32 ms por carácter) y lo corrige. El borrador vive en `hero.nameDraft` y tiene que cumplir dos reglas: cambiar **una sola letra**, y que esa letra mida casi lo mismo que la correcta (o/p difieren 0,006 em; u/y, 0,002 em). Lo que falta se dibuja invisible, así que el espacio está reservado desde el primer cuadro; si el borrador fuera más ancho que el nombre, o mezclara letras de los dos ("Ledemma"), el salto de línea cambiaría entre cuadros. Se verificó con "Ledezma" y con una transposición, y ambos fallaron.
- **Rol:** se escribe cuando termina el nombre y después rota en bucle: Full-Stack → Backend → Frontend → Full-Stack (cada uno queda 2,4 s). Solo se borra y se reescribe lo que cambia (en español queda "Desarrollador "; en inglés queda " Developer"). Los roles están en `data/hero/heroRoles.ts` y sus textos en `hero.role.<id>`. Va en mono con `tracking-wide`.
- **Cursor:** ámbar, fijo mientras se escribe y parpadeando en las pausas. Es un `span` en línea sin ancho: un `inline-block` abriría un lugar donde cortar la línea y el salto cambiaría según el cuadro.
- **Pausa automática:** el rol se frena solo cuando el Hero sale de pantalla o la pestaña queda en segundo plano, y el paisaje cuando la pestaña queda en segundo plano; fuera de cuadro las escenas quedan ocultas (`visibility: hidden`) y no se pintan. Sin un control en la página, WCAG 2.2.2 (pausar, detener, ocultar) no se cumple: es una decisión tomada, y quien necesite quietud la tiene con el movimiento reducido del sistema.
- **Fondo** (`HeroBackdrop`, `MountainScene`, `SceneLayer`, `SceneDefs`, `VolcanoBody`, `VolcanoEffects`, `SceneGround`, y `components/scene/SceneAtmosphere`, compartido con Sobre mí; la geometría en `lib/scene/mountainScene.ts`, `lib/scene/sceneGround.ts`, `lib/scene/sceneAtmosphere.ts`, `lib/scene/volcanoEffects.ts`, `lib/scene/sceneGeometry.ts` y `lib/scene/sceneStrokes.ts`): un paisaje en SVG propio pintado como una acuarela con pluma. Toma el lenguaje de las acuarelas de Alan Lee para _El Señor de los Anillos_ (la referencia fue su Minas Tirith): roca gris trabajada con trazos, nubes bajas que tapan las cumbres, una llanura de pasto seco en ocre con piedras oscuras y una perspectiva atmosférica fuerte. Es una ilustración original e inspirada en ese estilo, no una copia: no reproduce ninguna obra ni usa imágenes de la película. La ciudad no se dibujó: la figura central sigue siendo el volcán (el Monte del Destino), que ya era la silueta del Hero, y su resplandor ámbar sigue siendo el acento.
  - Capas (10 `svg` y el grano), de atrás hacia adelante: el cielo de Mordor (dos mantos de ceniza, ver abajo); nubes altas; las cadenas lejanas (una bruma casi borrada y dos moles a los costados del volcán); niebla y nubes que envuelven las cumbres de la derecha; las lomas del medio; el resplandor del cráter; la roca del volcán; lava, humo, brasas, niebla al pie y jirones que cruzan la falda; la llanura. Encima, un grano de papel (`bg-grain`) que se desvanece arriba y abajo.
  - **Cielo de Mordor** (`SkyMurk`, `lib/scene/skyMurk.ts`): no es un cielo despejado sino un techo de ceniza y niebla espesa que cubre todo el Hero. Son dos mantos de manchas anchas que se pisan (`hero-murk-ash`, `cloud-500` en claro y `cloud-700` en oscuro) con tintes de brasa (`amber-400` / `amber-800`) hacia el volcán, y una franja de resplandor bajo las cumbres (`HorizonGlow`) que sube con Backend y baja con Frontend. Están en `svg` propios, con la profundidad de lo más lejano (cursor 1 y 2, scroll 0,5 y 0,46) y se mueven casi sin verse. Es más espeso del lado del volcán; del lado del texto es más ralo.
  - **Claro y oscuro:** en claro es un día de ceniza (grises fríos, brasa rosada en el horizonte); en oscuro es la noche de la tierra negra (la ceniza casi negra, el resplandor rojizo bajo las nubes). Para que el texto siga leyéndose en claro, detrás de él hay un claro en la niebla (un degradé radial de `canvas`; en oscuro, a media opacidad, porque el humo y el resplandor del cráter pasaban por detrás del final de la frase en 1366 × 650). Va en la sección (`HeroVeil`), no en la escena: acompaña al texto cuando la escena se queda quieta para la cámara. Por debajo de `lg`, donde el texto ocupa todo el ancho, ese claro es más ancho y la niebla se ve más al pie.
  - Perspectiva atmosférica: lo lejano es pálido, frío y liso; lo cercano, cálido, contrastado y con trazos.

    | Plano  | Claro                                                                                    | Oscuro (de noche)                                               | Detalle                                                                |
    | ------ | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------- |
    | Cielo  | lienzo `cloud-300` a `cloud-100` a `sky-100`; nubes `cloud-200` con la panza `cloud-400` | lienzo `cloud-950` a `cloud-900` a `sky-900`; nubes `cloud-800` | manchas suaves que se pisan                                            |
    | Lejos  | `sky-200` a `sky-100`, que se funde en la bruma                                          | `cloud-800` a `cloud-950`                                       | sin trazos; manchas frías solo en la mole derecha                      |
    | Medio  | `cloud-200` a `ochre-100`                                                                | `cloud-800` a `cloud-900`                                       | sombreado leve, solo del lado del volcán                               |
    | Volcán | `cloud-400` a `cloud-300` a `ochre-200`; sombra `cloud-500`                              | `cloud-800` a `ochre-900`; sombra `cloud-950`                   | canaletas, cara en sombra, lascas, sombreado a lápiz y grietas         |
    | Frente | `ochre-200` a `ochre-400`; piedras `cloud-700`                                           | `ochre-900` a `ochre-800`; piedras `cloud-800`                  | miles de briznas, pinceladas secas, manchas de pasto y un camino claro |

  - Acuarela sin filtros: nada de `feTurbulence` ni `feDisplacementMap`, que cuestan al pintar y en el teléfono se notan. El efecto sale de aguadas en degradé (cada forma va de su tono arriba a la bruma abajo), manchas de agua (`blooms`: formas blandas recortadas a la forma que pintan), el filo de la roca oscurecido (el agua que se junta en el borde), filos irregulares (`roughen`) y trazos de pluma en un solo `path` por grupo: sombreado en grupos de 3 a 5 líneas (`hatch`), grietas (`gullies`), lascas (`shards`), briznas (`grass`) y pinceladas secas (`streaks`). Todo con semilla fija: el dibujo es siempre el mismo.
  - El borde de la hoja: abajo la acuarela se desvanece en el papel (un degradé al color del lienzo y un borde irregular), así el Hero se funde con lo que sigue. La llanura es quieta para la cámara: sube con el Hero y se funde, nunca se achica.
  - Colores: solo tokens. El ámbar es lo único encendido (lava, brasas y resplandor) y el celeste tiñe el cielo y la niebla. En oscuro es el mismo paisaje de noche: roca casi negra con trazos tenues, pasto ocre apagado y la lava como única luz fuerte. El cambio de tema es puro CSS: cada parada de un degradé toma el color de su propia clase (`currentColor`).
  - Las capas quietas (lejos, medio, roca, llanura) no comparten `svg` con nada animado: se pintan una vez y la cámara solo las mueve. Cuando algo se anima, solo se repinta su capa.
  - Animación (solo `transform` y `opacity`, con CSS): el resplandor del cráter respira (3,4 s), las vetas de lava vacilan a ritmos distintos, sube humo inclinado por el viento (9 bocanadas de 10 a 15 s), salen brasas (6, de 5 a 7,4 s) y las nubes y la niebla van y vienen muy despacio (de 38 a 100 s, en sentidos opuestos). Las duraciones están desfasadas para que nunca se repita el mismo cuadro.
  - Parallax con el cursor (`usePointerParallax`): las capas se corren en sentido contrario al cursor, más cuanto más cerca (3, 6, 8, 10, 16 y 24 px), con la propiedad `translate`; el eje vertical se mueve el 40 %. En táctil no hay.
  - Con el scroll, la cámara se aleja (ver "Relevo de escenas"): el paisaje sube con el Hero y, mientras entra Sobre mí, el volcán y las cadenas se achican hacia el horizonte de la torre, lo cercano más rápido que lo lejano. Es el lugar `mount-doom`, con marco `section`; su anclaje es el pie del volcán. En scroll 0 se ve igual que antes del relevo.
  - El rol cambia la luz: Backend es forja (el resplandor y la lava al máximo, sin amanecer), Frontend es amanecer (resplandor bajo y cielo más celeste), Full-Stack queda en el medio. La transición es de 700 ms.
  - Encuadre: el volcán está a la derecha. Desde `lg` el paisaje llena el ancho, mide el 54 % del Hero y recorta los costados. Por debajo se dibuja entero y se corre para que el volcán quede a la vista; su alto es la variable `--scene-h` (`clamp(14rem, 40vw, 26rem)`), que el Hero reserva como padding inferior: el texto nunca queda sobre las montañas. Ahí el humo también sube menos (`--smoke-rise`).
  - Pausa y movimiento reducido: con la pestaña en segundo plano se congelan las animaciones y el parallax del cursor; la cámara sigue al scroll. Con movimiento reducido el paisaje queda quieto, sin humo ni brasas, sin parallax del cursor y sin cámara: se va con un fundido.
  - Contraste: el texto del Hero mide 4,5:1 o más sobre el paisaje en claro y oscuro, también mientras la cámara se aleja (ver "Relevo de escenas"); en M2-01 se midió en 17 combinaciones de pantalla y tema, de 320 a 1920 px, con los tres roles. Nubes, manchas y trazos van del lado del volcán; lo que queda detrás del texto en pantallas anchas (la mole izquierda, la bruma, las lomas) es liso y pálido (oscuro, de noche).
- **Color:** el celeste ya no queda solo en el botón: es el rol (`text-link`), el cielo y la niebla; el ámbar es el cursor y la lava del volcán; el ocre, solo el pasto del dibujo.
- **Entrada del resto** (`animate-rise`, curva `ease-out-expo`): la frase, los botones y los perfiles suben mientras aparecen, solapados con el typewriter. Cada uno con recorrido, duración y demora distintos, para que se lea como una ola y no como un metrónomo.
- **Tamaño del nombre:** el token `display` bajó a `clamp(2.125rem, 1.2rem + 4.6vw, 4.75rem)`. Con el nombre completo, "Facundo Ledesma" quedaba justo en el borde de la columna y el salto de línea cambiaba entre cuadros. Se verificó de 300 a 1600 px, una vez cargada la fuente. A 320 px el nombre ocupa tres líneas, siempre tres.
- **Movimiento reducido:** el nombre y el rol aparecen completos; sin cursor, sin rotación y con el paisaje quieto.
- **"Descargar CV"** es el `DownloadCvButton` en variante `soft` (ver "Descargar CV"), con un tratamiento distinto al de la navbar y el footer; los PDF están en `public/cv/` y se declaran en `data/site/cv.ts`. **"Ver proyectos"** apunta a `#projects`, que existe desde M3.
- Los textos viven en el namespace `hero`; las etiquetas de los links sociales, compartidas con el footer, en `social`.
- **Terminal** (`components/typewriter/TerminalFrame` es el marco): el filtro por tecnología de Proyectos es interactivo. `TerminalWindow` es la versión decorativa (`aria-hidden`) que "ejecuta" las líneas que recibe por props cuando `ready` pasa a `true`; estuvo en Sobre mí hasta M2-05 y hoy no se usa.

### Sobre mí

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│     ╱╲╱╲          Sobre mí                 │    │      ╱╲╱╲            │
│    ( ◉  )                                  │    │     ( ◉  )           │
│     │  │          Bio en 3      ┌───────┐  │    │     ╱│  │╲   torre   │
│    ╱│  │╲         párrafos,     │ foto  │  │    │ ~~~~ niebla ~~~~     │
│   ╱ │  │ ╲        65 caract.    │  4:5  │  │    │  Sobre mí            │
│  ╱  │  │  ╲                     └───────┘  │    │  Bio…                │
│ ╱   torre  ╲      Experiencia              │    │  ┌──────┐            │
│~~~ niebla ~~~     Formación                │    │  │ foto │            │
│                                            │    │  └──────┘            │
│                                            │    │  Experiencia ·       │
│                                            │    │  Formación           │
└────────────────────────────────────────────┘    └──────────────────────┘
```

**Como quedó (M2-02):** la torre a la izquierda (desde `lg`) y el contenido en el 60 % derecho: la bio con la foto 4:5 al lado desde `md` (debajo en mobile), Experiencia y Formación.

- **Experiencia desplegable** (`CollapsibleEntry`, `EntryMeta`, `EntryDetails`): a la vista quedan el puesto, la empresa y el período; la descripción y las tareas se abren al hacer clic en cualquier punto de esa cabecera. Cerrada por defecto. El botón es solo el título (`aria-expanded`, `aria-controls`), con un chevron que gira; el área clickeable y el anillo de foco cubren la cabecera entera. Abre en 250 ms y cierra en 200 ms con `ease-out-expo`, animando las filas de la grilla y la opacidad; cerrado queda `invisible`, fuera del teclado y del lector de pantalla. Con movimiento reducido es instantáneo. Una entrada sin `description` ni `tasks` (Formación) se muestra fija. Los textos están en `data/about/background.ts`.

- **Fondo** (`AboutBackdrop`, `TowerStage`, `TowerDefs`, `TowerBody`, `TowerBase`, `EyeOfFire`, `CarvedRock`, `TowerLand`, con los tonos en `components/scene/stone/stoneTones.ts`; la geometría en `lib/scene/baradDur/`, `lib/scene/stone/` y `lib/scene/gorgoroth.ts`): Barad-dûr, la torre del Ojo, en el mismo mundo que el Hero (ceniza de Mordor y el ámbar como única luz), dibujada a partir de la foto de una miniatura que mandó Facundo, con sus proporciones: la torre se dibuja en las unidades de la foto (683 × 1200) y `MODEL_FIT` la ubica en la escena. Es piedra negra con mucho detalle, no una silueta lisa: el Ojo entre los dos cuernos; la corona, una jaula de costillas que se cierra hacia abajo, con púas arriba y aletas a los costados; el fuste alto y angosto, con una ventana grande y un anillo de púas con arcos en punta; el cuerpo, que se ensancha hacia abajo, con pilares apretados de anchos distintos (algunos hundidos, otros contrafuertes largos que cruzan de un tramo al otro), remates en punta a distintas alturas, ventanas finitas, nichos y cornisas cortadas (`piers.ts`), y pináculos que asoman en los bordes; las masas de roca que trepan en diagonal por la parte baja, picadas en bloques angulosos con la cara de arriba con luz (`rubble.ts`); dos torrecillas sueltas, con cielo entre ellas y la aguja (la izquierda más alta), con corona de púas y anillos; la fortaleza, con el cuerpo almenado al centro, contrafuertes con remate en punta, aguilones y portales oscuros; los riscos a los costados y el borde de roca del frente, con la puerta, un escudo chico de luz ámbar. La luz viene de arriba a la izquierda: cada relieve tiene el filo izquierdo con luz y la mitad derecha de la torre va en sombra.
  - Capas (6 `svg`), de atrás hacia adelante: el cielo (ceniza, con bancos bajos teñidos de brasa a la altura del Ojo), la cadena lejana con su niebla, la aguja (corona, fuste y cuerpo), el pie (rocas, torrecillas, riscos, fortaleza y borde de roca, sobre la meseta), el Ojo con los cuernos y dos jirones a los costados (no tapan la torre), y la niebla baja con los peñascos del primer plano, por debajo del borde de roca. Encima, el grano de papel y los fundidos al lienzo. Todo menos el cielo va en un `relayGroup`.
  - Colores: solo tokens (`towerTones.ts`). La piedra: caras de roca con luz `cloud-500`, franja con luz de los pilares `cloud-600`, caras de costado `cloud-700`, pilares hundidos `cloud-800`, sombra `cloud-900`, hendijas y ventanas `cloud-950`; los filos con luz, trazos `cloud-400`; el contorno a pluma, `cloud-950`. En oscuro todo sube un paso (`cloud-600`, `cloud-700`, `cloud-800` y `cloud-900`; filos `cloud-500`; contorno `cloud-500` translúcido) para que la torre se recorte contra la noche. Todo es opaco: ninguna parte de la torre deja ver lo que tiene detrás.
  - El Ojo (`EyeOfFire`, en su propia capa para que la torre no se vuelva a pintar): una llama ancha y acostada en forma de almendra, al centro, entre las puntas de los cuernos, que la abrazan desde los costados y pasan por delante de su borde. Capas corridas entre sí (no anillos parejos): el borde deshilachado `amber-600`, el fuego `amber-500`, el oro `ochre-400` y el centro `ochre-200`, con vetas `amber-500` que salen de la pupila. Sin halos redondos: una luz tenue con la misma forma de la llama, apenas más grande (`amber-400` al 10 %; oscuro `amber-500` al 15 %), que respira (`animate-pulse-glow`). El borde y el centro vacilan a ritmos distintos (`animate-flicker`), el filo de adentro de los cuernos toma la luz y la pupila, una raja vertical, mira despacio de un lado al otro (`animate-eye-scan`, 11 s). La ceniza, la niebla y los jirones van y vienen (`animate-drift`, de 44 a 120 s).
  - Es el lugar `barad-dur`, con marco `stage`: la escena es la pantalla debajo de la navbar y queda quieta mientras se lee la sección. Llega con la cámara (ver "Relevo de escenas"): mientras la pista y la sección pasan, la torre aparece grande, como un solo cuerpo, y se achica hasta su sitio alrededor del Ojo, que se ve todo el tiempo, y los peñascos entran últimos desde abajo; el Monte del Destino, cada vez más chico, se posa en el horizonte a la izquierda (`relayHorizon`, al 14 % del escenario y al 70 % de su alto).
  - Profundidades: cielo de fondo (`backdrop`), cadena lejana 2,4, aguja, Ojo y cuernos 1, pie de la torre y meseta 0,85 (al llegar se separa apenas de la aguja), niebla baja y peñascos 0,55 (llegan últimos y más grandes). La cámara mira el Ojo mientras la torre llega (`relayFocus`, al 7 % del alto) y la torre se apoya en la puerta (`relayAnchor`, al 91 %).
  - Encuadre: la torre se ve entera, del Ojo al borde de roca (del 4 % al 94 % del alto del escenario). El escenario es un cuadrado centrado: desde `lg`, del alto de la pantalla debajo de la navbar (hasta 60rem), en la columna izquierda del contenido; por debajo, del alto de la franja de `--tower-h` (`clamp(20rem, 100vw, 34rem)`) que la sección reserva arriba como padding. Revisado en 1920 × 1020, 1366 × 650 y 390 px.
  - El papel (`AboutVeil`, dentro de la sección, así scrollea con el texto): por debajo de `lg`, un degradé al lienzo de 1,5rem al final de la franja, debajo del borde de roca; desde `lg`, un degradé a `canvas` que empieza 6rem antes de la columna del texto deja el fondo liso detrás de él, y se desvanece arriba para no cortar la escena mientras la sección entra.
  - Contraste: el texto mide 4,5:1 o más sobre la escena durante y después del relevo (el peor caso, 4,58, en claro), en el peor píxel de cada línea (ver "Relevo de escenas").
  - Pausa y movimiento reducido: con la pestaña oculta se congelan las animaciones. Con movimiento reducido la escena aparece con un fundido, quieta y completa.

### Stack técnico

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  Stack técnico                             │    │  Stack técnico       │
│                                            │    │                      │
│  ◇ Lenguajes                               │    │  ◇ Lenguajes         │
│  [JavaScript] [TypeScript] [PHP]           │    │  [◦ JavaScript]      │
│                                            │    │  [◦ TypeScript]      │
│  ◇ Back-End                                │    │                      │
│  [   ⬢   ] [Express] [NestJS] ...          │    │  ◇ Back-End          │
│                                            │    │  [◦ Node.js] ...     │
└────────────────────────────────────────────┘    └──────────────────────┘
```

Cada grupo es una tarjeta con su nombre, un ícono chico y sus tecnologías. Las tarjetas se apilan al scrollear (no forman una grilla).

- Apilado (`components/ui/CardStack`): el bloque queda fijo bajo la navbar y cada gesto de rueda o touchpad trae una sola tarjeta desde abajo, que se apoya sobre las anteriores; al subir, se va. La pila mide como mínimo la pantalla más el recorrido de las tarjetas, así la última llega también en ventanas altas. Un gesto largo no salta tarjetas: mientras dura la pila, `hooks/motion/useStepScroll` avanza de a una. Cada muesca o barrida nueva avanza enseguida y la inercia de la anterior se ignora (`lib/scroll/stepGate`). Fuera de la pila, y con teclado o la barra, el scroll es libre. Cada tarjeta queda 52 px más abajo que la anterior, así los títulos siguen a la vista, y las de atrás se achican un 3,5 % por cada tarjeta que tienen encima. Transición de 350 ms, `ease-out-expo`. En táctil, con movimiento reducido, o si la pila no entra en la pantalla (menos de 560 px de alto, o de 720 px en ventanas angostas), los grupos van uno debajo del otro, siempre a la vista.

- **Fondo** (`GateBackdrop`, `GateStage`, `GateDefs`, `GateWall`, `GateTower`, `GateLand`, con los tonos en `gateTones.ts`; la geometría en `lib/scene/blackGate/`): la Puerta Negra, inspirada en una ilustración que mandó Facundo. La torre mayor a la derecha, unida al peñasco; la muralla almenada se va en perspectiva hacia la torre lejana de la izquierda, con la puerta de hierro en el medio (una línea ámbar entre las hojas), y un camino baja hasta las rocas del frente.
  - Barad-dûr y el Monte del Destino no se vuelven a dibujar: son los lugares anteriores, que la cámara dejó atrás. `relayHorizon` (38 % del ancho, 49 % del alto) posa la torre del Ojo detrás de la muralla, entre las dos torres, y el volcán queda más lejos, a su izquierda. Por eso el cielo de este lugar es translúcido y las lomas tapan solo el pie de la torre.
  - Las torres (`tooth.ts`) salen de un perfil y tres caras (luz, frente, sombra), con nichos, cornisas y púas; la misma función dibuja la grande y la chica. La muralla (`rampart.ts`) se calcula en perspectiva con un punto de fuga. Las rocas (`lib/scene/stone/blocks.ts`, `RockHeap`) son pilas de bloques de tres caras, dibujadas de atrás hacia adelante.
  - Es el lugar `black-gate`, con marco `stage`. Desde `lg` ocupa la pantalla y las tarjetas, opacas, van encima; por debajo, una franja arriba (`--gate-h`), como en Sobre mí.
  - El papel (`GateVeil`): detrás del título y la introducción, un claro que scrollea con ellos y se desvanece a la altura de la primera tarjeta. Contraste del título y la introducción: 5,47:1 o más en el peor píxel, en 7 pantallas de 320 a 1920 px, en claro y oscuro, en 8 puntos del relevo.
  - Con movimiento reducido la Puerta aparece con un fundido, quieta, y los lugares anteriores no se ven.

- Cada tecnología es una caja con borde y radio `sm`, sin relleno, con el nombre en negrita.
- Al pasar el mouse, el nombre se reemplaza por el ícono de la tecnología, centrado. La transición es pausada: 400 ms el ícono y 300 ms el nombre. El ancho lo da el nombre y no cambia, así ninguna caja vecina se mueve ni salta de renglón.
- Tamaño de los íconos: no todos llenan su cuadro (MySQL, PHP o Mongoose son anchos; MongoDB, angosto). `skillIconScale` en `lib/stack/skillIcons.ts` agranda los que dibujan menos, hasta igualar el área visible (unos 0,9 del cuadro, tope 1,35×). Un ícono nuevo se mide y, si queda chico, se suma ahí.
- En táctil (sin mouse) se ven el ícono y el nombre juntos.
- Íconos de un solo color, con el color del texto (no los colores de cada marca). Son decorativos: el nombre sigue en el documento para los lectores de pantalla.
- El cursor es `pointer` sobre cada caja.
- Aprendiendo se distingue con borde punteado, además de su título y su nota. Es el único grupo con nota.
- Los datos están en `data/stack/` (tecnologías, y nombres y orden de los grupos); `lib/stack/groupSkills` arma los seis grupos y manda a Aprendiendo las que tienen `learning: true`.

### Proyectos

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  Proyectos  [●●● Todos|Full|Front|Back $_] │    │  Proyectos [tabs $_] │
│                                            │    │                      │
│      ┌─────┌──────────────────┐─────┐      │    │ ┌─┌──────────────┐─┐ │
│   ┌──│     │    destacado     │     │──┐   │    │ │ │  destacado   │ │ │
│   │  │     │  imagen + badges │     │  │   │    │ │ │ [Demo][Cód.] │ │ │
│   └──│     │  [Demo] [Código] │     │──┘   │    │ └─└──────────────┘─┘ │
│      └─────└──────────────────┘─────┘      │    │                      │
│                                            │    │                      │
└────────────────────────────────────────────┘    └──────────────────────┘
```

Un carrusel en forma de mazo: una carta al centro y las demás asomando detrás, a los costados. Los destacados ocupan el medio del mazo y el carrusel arranca en uno de ellos. Se pasa con flechas, arrastrando o con el teclado. La primera vez que entra en pantalla las cartas se reparten una por una, de izquierda a derecha; con movimiento reducido aparecen ya acomodadas. Cada tarjeta lleva al detalle del proyecto (`/projects/:slug`, M11); "Código" y "Demo" van directo a sus destinos. Esta sección tiene de fondo Minas Tirith, como lugar del relevo.

- **Fondo** (`CityBackdrop`, `CityStage`, `CityDefs`, `CityWalls`, `CityLand`, con los tonos en `cityTones.ts`; la geometría en `lib/scene/minasTirith/`): Minas Tirith, inspirada en una ilustración que mandó Facundo. La ciudad es la protagonista, sobre el Mindolluin; adelante, la llanura dorada con dos caminos que se cruzan y rocas a los costados. Sin personajes.
  - La ciudad son siete niveles (`tiers.ts`): cada uno es un muro curvo con almenas, arcos ciegos y torres, y por encima asoman las casas (`city.ts`, `towers.ts`). La peña (`pier.ts`) la parte en dos: la luz viene de la derecha, así que a su izquierda la piedra va en sombra (`frontTone`, `sideTone`). Arriba, la Torre Blanca (`citadel.ts`); abajo, la Gran Puerta (`gatehouse.ts`).
  - De noche la piedra es gris luna y las ventanas se encienden en ocre.
  - Solo se mueven las nubes y la bruma, muy despacio. Van en capas propias, separadas de las montañas y de la ciudad: una animación dentro de un `svg` obliga a repintarlo entero en cada cuadro.
  - La bruma de esta escena y la de la Puerta Negra son bancos sueltos (`MistBanks`, `lib/scene/mistBanks.ts`), de distinto largo, alto y altura, con huecos entre uno y otro. Una banda continua (`Mist`) se lee como una línea recta que corta la imagen. Por lo mismo, el borde de la llanura ondula.
  - Es el lugar `minas-tirith`, con marco `stage`. Desde `lg`, antes del título hay un tramo de `60svh` (`CITY_VISTA`) en el que la ciudad se ve entera; los enlaces a `#projects` lo saltean con un `scroll-margin` negativo y caen con el título y el mazo a la vista. Por debajo de `lg`, una franja arriba (`--city-h`), como en Sobre mí y Stack.
  - El papel (`CityVeil`): un claro suave detrás del título. Contraste del título: 6,1:1 o más en el peor píxel, en 6 combinaciones de pantalla y tema de 390 a 1920 px, en 10 puntos del scroll.
  - Con movimiento reducido aparece con un fundido, quieta.

**Carrusel** (`sections/projects/ProjectDeck`): se ven la carta del centro y hasta dos por lado. El orden es: la primera mitad del resto, los destacados y la segunda mitad. Las de los costados no reciben foco; un clic las trae al centro. No da la vuelta en los extremos. El reparto sale de un mazo opaco a la izquierda, ocurre una sola vez y se corta si la persona navega. Arriba hay una sola ventana de terminal (`sections/projects/TechTerminal`), del ancho del mazo: las categorías son sus pestañas (`ProjectFilters`) y debajo está la búsqueda por tecnología, combinables. Filtra al apretar Enter; "ls" lista las tecnologías y "clear" limpia. La tecnología activa se ve como un botón con ✕ en la línea de comando, y sin resultados aparece "Limpiar filtros" en un panel opaco, legible sobre la escena. Acepta formas cortas ("node", "tailwind"), sugiere si la coincidencia es parcial y avisa si la tecnología está en el stack pero sin proyectos.

**Tarjeta** (`sections/projects/ProjectCard`): en reposo muestra solo la captura en 16:9, el título y la descripción en tres líneas como máximo, para que el mazo no pese. Con el mouse encima, el foco del teclado o un toque, "Demo" (con relleno) y "Código" (con borde) aparecen sobre la captura, la descripción se muestra completa y debajo se abren las tecnologías en píldoras (`Badge`). La captura se queda en 16:9 al abrirse, así el título no se mueve. La descripción y las píldoras crecen juntas, como una sola pieza (300 ms al abrir y 200 ms al cerrar, `cardReveal`). Desde 640 px el mazo tiene alto fijo (`30rem`): la tarjeta abierta se extiende sobre el margen de abajo sin alargar la sección, porque el paisaje de fondo depende de ese alto y se correría. Debajo de ese ancho la sección crece, porque la tarjeta angosta es más alta que el margen. Con más texto o tecnologías hay que revisar que siga entrando. El detalle completo es la página del proyecto (M11). Las capturas son WebP de 1280×720 en `public/screenshots/<slug>.webp`. Sin captura se muestra un ícono sobre `sunken`. Al abrirse, el borde se cambia por `shadow-raised`; la tarjeta no se desplaza.

**Controles** (`DeckControls`): las flechas van sobre los bordes de la carta del centro y se atenúan en los extremos, donde siguen visibles para no perder el foco. No hay contador ni indicadores visibles; la posición se anuncia solo a lectores de pantalla.

### Detalle de proyecto

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  ← Volver a proyectos                      │    │  ← Volver            │
│                                            │    │                      │
│  Título del proyecto                       │    │  Título del proyecto │
│  badge · badge · badge   [Código] [Demo]   │    │  badge · badge       │
│                                            │    │  [Código] [Demo]     │
│  Qué es                                    │    │  Qué es              │
│  Implementación                            │    │  Implementación      │
│  Despliegue                                │    │  Despliegue          │
│  Desafíos y aprendizajes                   │    │  Desafíos            │
│                                            │    │                      │
│  [ captura ampliable ]                     │    │  [ captura ]         │
│                                            │    │                      │
└────────────────────────────────────────────┘    └──────────────────────┘
```

Página propia por proyecto, en `/projects/:slug` (M11). La tarjeta abierta enlaza con "Ver detalles". Muestra título, captura, descripción, tecnologías, los botones y un bloque por tema. Al volver, el home recupera el scroll y la carta que estaba al centro, sin repetir el reparto. Arriba, el link para volver a Proyectos, que regresa al home en `#projects`. Cada tema es un bloque con su encabezado; los bloques sin dato no se dibujan. El fondo es Minas Tirith, fijo, y el contenido scrollea por encima sin moverse. Un slug inexistente muestra un aviso con el link para volver. Cualquier otra ruta desconocida muestra la página 404 (`pages/notFound`).

- **Captura** (M11-03, `pages/project/ProjectShot`): es un botón que abre la captura en el `Modal` en su variante `wide`, hasta 1280 px y sin pasarse del alto de la pantalla. El botón va encima de la imagen, como hermano, para que el `alt` se siga leyendo. Con mouse, el ícono de ampliar aparece en hover y foco; en táctil queda siempre visible. Se hunde apenas al presionar (`scale(0.99)`). En pantallas angostas la captura ocupa el 60 % del alto y se recorre deslizando de costado, porque ajustada al ancho quedaría del mismo tamaño que en la página. Sin captura no hay botón.

### Certificados

```
Desktop                                           Mobile
┌────────────────────────────────────────────┐    ┌──────────────────────┐
│  Certificados                              │    │  Certificados        │
│ ┌────────────────────────────────────────┐ │    │ ┌──────────────────┐ │
│ │ (Todos) (Udemy) (YPF) (TodoCode)       │ │    │ │ (Todos) (Udemy)  │ │
│ │ ────────────────────────────────────── │ │    │ │ (YPF) (TodoCode) │ │
│ │ ┌───┐ Título del certificado           │ │    │ │ ┌───┐ Título     │ │
│ │ │min│ Emisor  fecha  skill  skill   [↗]│ │    │ │ │min│ Emisor  [↗]│ │
│ │ └───┘                                  │ │    │ │ └───┘ fecha      │ │
│ │ ────────────────────────────────────── │ │    │ │ ──────────────── │ │
│ │ ┌───┐ Título del certificado           │ │    │ │ ┌───┐ Título     │ │
│ │ │min│ Emisor  fecha  skill  skill   [↗]│ │    │ │ │min│ Emisor  [↗]│ │
│ │ └───┘                                  │ │    │ │ └───┘ fecha      │ │
│ │ ────────────────────────────────────── │ │    │ │ ──────────────── │ │
│ │ [Ver más]                              │ │    │ │ [Ver más]        │ │
│ └────────────────────────────────────────┘ │    │ └──────────────────┘ │
└────────────────────────────────────────────┘    └──────────────────────┘
```

Lista cronológica en filas con separadores, no tarjetas: se lee como un historial y escala bien a muchos certificados. Va dentro de un panel opaco (`surface`, `shadow-raised`) para que se lea sobre Rivendel; el panel se alinea a la izquierda, con un ancho máximo de 42 rem (`max-w-2xl`), y deja ver el puente, la casa de huéspedes y la garganta a la derecha mientras se lee. Con 56 rem tapaba el 74 % del ancho en 1440 px. Van del más reciente al más viejo, sin agrupar por año: la fecha está en cada fila, en un `<time>`.

- **Fila** (M4-03): compacta, de unos 72 px, para que la lista entre en una pantalla. A la izquierda, la miniatura en 4:3 (72 px de ancho; 60 en celular) con `object-cover` y un borde apenas marcado, para que las imágenes casi blancas de Udemy no parezcan hojas en blanco. En el medio, el título (`h3`) y, debajo, en una sola línea, el emisor (texto, sin logo; con más peso que la fecha), la fecha con `Intl.DateTimeFormat` ("noviembre de 2026" / "November 2026") y las skills como `Badge` chico. A la derecha, el enlace a la credencial: solo el ícono `ExternalLink`, de 44 px, con `aria-label` y `title`, que se abre en otra pestaña. Sin `credentialUrl` o sin skills, la fila se dibuja sin esas partes. Los títulos no se cortan: si no entran, pasan a otra línea. En celular las skills no se muestran. Hasta M4-04 la miniatura es una imagen sin botón.
- **Miniatura** (M4-04): es el botón que abre el visor, con un `aria-label` de acción ("Ampliar el certificado de …") y `aria-haspopup="dialog"`. Con mouse (`pointer-fine:`), el ícono de ampliar de la esquina aparece en hover y foco; en táctil queda siempre visible, porque ahí no hay hover. Usa la versión de 480 px (`file.thumb`) con `loading="lazy"`.
- **Visor** (M4-04, `CertificateViewer` sobre `components/ui/Modal`): un `<dialog>` abierto con `showModal()`, así el navegador aporta el foco atrapado, el resto de la página inerte y el cierre con Esc. Muestra el título, el emisor y la fecha, y debajo el archivo grande (`file.src`): una `<img>` con su `alt`, o un `<iframe>` con un enlace para abrir el PDF en otra pestaña. Cierra con Esc, con el botón "Cerrar" y con clic en el fondo (solo si el clic empezó en el fondo, para que arrastrar al seleccionar texto no lo cierre). El foco vuelve a la miniatura. Mientras está abierto la página no se desplaza: `html:has(dialog:modal)` oculta el scroll y reserva la barra (`scrollbar-gutter: stable`), y `data-lenis-prevent` evita que Lenis siga moviendo la página. Entra con una animación de 220 ms (la caja sube y crece un poco; el fondo se oscurece) que se apaga con movimiento reducido; al cerrar no anima. El `Modal` es genérico: la captura del detalle de proyecto (M11-03) lo reutiliza.
- **Filtro** (M4-03): chips por emisor, `aria-pressed` y `min-h-10`, como las pestañas de `ProjectFilters`. Son "Todos" y un chip por cada emisor de los datos, así que sumar un certificado no obliga a tocar el componente. En celular los chips pasan a una segunda línea (sin scroll horizontal, que escondería el último). Las skills no filtran. Un texto oculto con `aria-live` anuncia cuántos certificados quedan y de qué emisor.
- **Movimiento:** sin entrada escalonada ni animación de las filas al filtrar; los chips cambian de color en 150 ms y se hunden con `active:scale-[0.97]`.
- Al filtrar, la sección conserva su alto (`useHeldHeight`): el panel se achica, los chips no se mueven y se ve más Rivendel.
- La miniatura usa una versión de 480 px (`file.thumb`, en `public/certs/thumbs/`); el archivo grande queda para el visor. Si no carga, se ve un ícono con el mismo texto alternativo.
- **Ver más** (M4-03): aparece cuando hay más de 6 certificados, suma de a 6 y lleva el foco a la primera fila nueva. La vista ampliada abre en un modal (M4-04).

- **Fondo** (`sections/certificates/scene/Vale*`, con los tonos en `valeTones.ts`; la geometría en `lib/scene/rivendel/`): Rivendel, inspirada en una ilustración que mandó Facundo. La casa élfica y sus agujas sobre la ladera de otoño, el puente de arcos calados sobre las cascadas, la garganta con el puente chico a la derecha y dos acantilados con pinos que enmarcan. Sin personajes.
  - La arquitectura sale de piezas que se combinan en `houses.ts`: faldones curvos con tejas en rombo, crestería y remates en espiral (`roofs.ts`), arquerías con vidrieras, faroles y balcones (`stonework.ts`), frontones calados o con galería (`halls.ts`), torres octogonales por pisos y la torre lirio (`turrets.ts`, `towers.ts`) y las bóvedas de encaje del puente y del pabellón (`lace.ts`). Una casa nueva es otra combinación, sin tocar los componentes.
  - Cada edificio es una lista de trazos con tono (`marks.ts`), dibujados en orden de atrás hacia adelante; los colores están en `valeTones.ts`.
  - De día, una mañana de otoño: piedra crema, techos de madera, follaje ocre y naranja y agua clara. De noche, el anochecer de la referencia, con las ventanas encendidas en ocre y un halo suave (`Hearths`).
  - Los tonos que la paleta no tiene (naranja de otoño, verde azulado de los pinos, piedra al anochecer) salen de mezclar dos tokens con `color-mix`; no hay colores nuevos.
  - Se mueven la bruma, las nubes, las cascadas (`Falls`) y nueve hojas que caen (`ValeLeaves`, solo desde `lg`). El agua y las hojas son capas HTML que solo animan `transform` y `opacity`, así no obligan a repintar los `svg` de la escena. Con movimiento reducido el agua queda quieta y las hojas no se dibujan.
  - Es el lugar `rivendel`, con marco `stage`. Desde `lg`, antes del título hay un tramo de `60svh` (`VALE_VISTA`) en el que se ve entera, como en Proyectos; por debajo de `lg`, una franja arriba (`--vale-h`).
  - El papel (`ValeVeil`): un claro suave detrás del título. Contraste del título: 5,0:1 o más en el peor píxel, en 1024, 1440 y 1920 px y los dos temas, a lo largo del scroll.

  | Capa (Certificados)              | `z`    |
  | -------------------------------- | ------ |
  | Cielo                            | fondo  |
  | Nubes                            | 3      |
  | Paredes de roca y sus cascadas   | 2,1    |
  | Bruma de la pared y la garganta  | 1,5    |
  | Ladera, casas, puente y cascadas | 1      |
  | Bruma del pie                    | 0,8    |
  | Pinos de adelante y acantilados  | 0,55   |
  | Hojas                            | quieta |
  - Cada capa que cubre toda la pantalla cuesta memoria de video: con demasiadas, Chrome deja huecos en monitores 5K. Por eso los planos a distancias parecidas comparten capa, los pinos usan `fill-opacity` (con `opacity` Chrome crea una capa más) y el grano (`StageGrain`) no se dibuja desde 1536 px de ancho con densidad doble.

### Descargar CV

No tiene sección propia: el componente `DownloadCvButton` (`components/cv/`) vive en la navbar, en el footer y en el Hero, y cada lugar usa una variante distinta para que no se repita el mismo botón tres veces. Solo "Ver proyectos" lleva relleno; el CV nunca usa el acento.

| Lugar          | Variante  | Cómo se ve                                                                                                                                                                                  |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero           | `soft`    | Botón con borde `line-strong`, fondo `surface` al 60 % con desenfoque y el ícono en `link` (`sky-700` en claro, `sky-300` en oscuro). Al pasar el mouse el fondo se vuelve `surface` pleno. |
| Navbar (`lg+`) | `icon`    | Solo el ícono de descarga, ghost de 44 × 44, con `aria-label` y `title` "Descargar CV". Va a la izquierda del selector de idioma.                                                           |
| Menú mobile    | `outline` | Botón con borde y texto, junto al selector de idioma; cierra el menú al tocarlo.                                                                                                            |
| Footer         | `link`    | Link de texto chico (`CvTextLink`) con ícono y subrayado que se dibuja al pasar el mouse. Va antes de los íconos sociales; el footer pasa a columna por debajo de `md`.                     |

- Descarga la versión del idioma activo (`data/site/cv.ts`: `files` es un `Localized<string>`) y no se dibuja si `available` es `false`.
- El ícono es decorativo (`aria-hidden`); el nombre accesible es el texto visible, o el `aria-label` en la variante `icon`.
- El subrayado del footer queda quieto con movimiento reducido.
- La variante `accent` del botón sigue definida, pero hoy no se usa; si más adelante el CV tiene su propio bloque, ahí puede ir el acento.

### Contacto

```
Desktop                                              Mobile
┌───────────────────────────────────────────────┐    ┌──────────────────────┐
│  Contacto                                     │    │  (franja: la puerta) │
│ ┌──────────────────┬──────────────┐           │    │  Contacto            │
│ │ Hola, Facundo:   │      [sello] │   ______  │    │ ┌──────────────────┐ │
│ │ Tu mensaje       │              │  /  __  \ │    │ │ Hola,     [sello]│ │
│ │ ________________ │ Tu nombre    │ |  /  \  |│    │ │ Facundo:         │ │
│ │ ________________ │ ____________ │ | | () | |│    │ │ Tu mensaje ____  │ │
│ │ ________________ │ Tu email     │ |  \__/  |│    │ │ Tu nombre  ____  │ │
│ │ ________________ │ ____________ │           │    │ │ Tu email   ____  │ │
│ │ [Enviar mensaje] Te respondo... │           │    │ │ [Enviar mensaje] │ │
│ └─────────────────────────────────┘           │    │ └──────────────────┘ │
└───────────────────────────────────────────────┘    └──────────────────────┘
```

El formulario es una postal apaisada (`ContactPostcard`), a la izquierda, de 36 rem de ancho y unos 430 px de alto, para que la casa quede a la vista mientras se escribe. `Postcard` define los cuatro lugares (saludo, mensaje, datos y pie) y lo usan tanto el formulario como el estado enviado.

- **Orden de postal:** a la izquierda, el saludo y el mensaje sobre renglones; a la derecha, la estampilla y los datos de quien escribe. En mobile va todo en una columna. Los campos no llevan caja: solo el renglón de abajo, en `line-strong`; con foco se engrosa en `focus` y con error pasa a `accent`. El último renglón del mensaje y el del email quedan a la misma altura.
- **Errores:** debajo de cada campo, con ícono y texto. El lugar está reservado, así la postal no cambia de alto. Al enviar con errores, el foco va al primero.
- **Estampilla** (`PostcardStamp`): la misma puerta de la escena, en chico y centrada, en la esquina superior derecha con el mismo margen arriba y al costado. Es decorativa.
- **Enviado:** la estampilla recibe el matasellos con la fecha, el saludo pasa a "Mensaje enviado" (toma el foco) y el mensaje queda en los renglones. La entrada dura 300 ms.
- **Fallo del envío:** aviso con `role="alert"` al lado del botón, en el lugar de la aclaración; lo escrito no se pierde.
- **Otras vías** (`ContactLinks`): franja al pie, separada por una línea, con la dirección escrita, "Copiar email" y LinkedIn. Queda a la vista en todos los estados. Al copiar, el botón dice "Copiado" 2 segundos; si el navegador no deja, avisa y selecciona la dirección.
- **Fondo** (`sections/contact/scene/Shire*`, con los tonos en `shireTones.ts`; la geometría en `lib/scene/shire/`): Bag End, inspirada en una ilustración que mandó Facundo. La loma con la puerta verde entreabierta, dos ventanas redondas y las chimeneas; detrás, el valle con campos, cercos, río y huerta. Sin personajes.
  - De noche se encienden la puerta y las ventanas, con luz sobre las baldosas (`Hearths`).
  - Se mueven solo las nubes y el humo de la chimenea.
  - Es el lugar `shire`, con marco `stage`; desde `lg` hay un tramo de `60svh` (`SHIRE_VISTA`) en el que se ve entera, y por debajo, una franja arriba (`--shire-h`).
  - Contraste del título: 5,7:1 o más en el peor píxel, en 390, 1024, 1440 y 1920 px y los dos temas, en cuatro puntos del scroll.

  | Capa (Contacto)                | `z`   |
  | ------------------------------ | ----- |
  | Cielo                          | fondo |
  | Nubes                          | 3     |
  | Lomas lejanas, campos y cercos | 2,2   |
  | Valle, río, huerta y árboles   | 1,5   |
  | Loma, casa y patio             | 1     |
  | Flores y cerco del frente      | 0,55  |

### Correo de contacto

El correo que llega a `CONTACT_TO` (`apps/api/src/templates/contact-mail.ts`) sigue la idea de la postal: una tarjeta blanca de esquinas redondeadas sobre Cloudy White, con una banda fina en Sky Blue y el anillo del favicon en Amber Red como sello. El título dice quién escribe, con su email debajo; después van el mensaje y, en gris, cómo responder.

- Siempre claro, con los colores en hex copiados del tema: los clientes de correo no leen variables CSS.
- Maquetado con tablas y estilos en línea, sin imágenes, fuentes ni hojas de estilo externas.
- Todo lo que viene del formulario se escapa, y la plantilla no arma ningún link. Va junto a la versión de texto plano.

## Cómo usar los tokens

- Color: solo roles (`bg-canvas`, `text-ink`, `text-link`, `bg-primary`...). Si falta un rol, se agrega en `theme.css`; no se usa un hex suelto ni una escala directo en un componente.
- Tipografía: solo la escala (`text-base`, `text-4xl`, `text-display`) y las tres familias.
- Radios y sombra: `rounded-md`, `rounded-lg`, `shadow-raised`.
- Si un valor se repite tres veces y no es un token, se agrega al tema (DRY); no se anticipa.
