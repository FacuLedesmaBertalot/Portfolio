# Plan del Portfolio Personal

## 1. Visión y stack

**Objetivo:** un portfolio rápido, accesible y fácil de mantener, donde agregar un proyecto o un certificado nuevo sea editar un archivo de datos (sin tocar componentes). Secciones: Sobre mí, Stack técnico, Proyectos, Certificados, Descargar CV y Contacto. Bilingüe (español / inglés).

| Capa       | Tecnología                                | Para qué                                                       |
| ---------- | ----------------------------------------- | -------------------------------------------------------------- |
| Front-end  | React + Vite + TypeScript                 | SPA rápida, tipado de datos (proyectos, certificados)          |
| Estilos    | Tailwind CSS                              | Diseño consistente con tokens (colores, tipografía, espaciado) |
| Back-end   | Node.js + Express + TypeScript            | API mínima: formulario de contacto                             |
| Validación | Zod                                       | Mismo esquema para validar el formulario en front y back       |
| Email      | Nodemailer por SMTP (Gmail)               | Envío del mensaje de contacto                                  |
| i18n       | i18next + react-i18next                   | Español / inglés                                               |
| Calidad    | ESLint, Prettier, Vitest, Testing Library | Lint, formato y tests                                          |
| DevOps     | Vercel, GitHub Actions                    | Hosting del front y la API, y pipeline CI/CD                   |

**Arquitectura:** monorepo con dos apps. El front consume datos estáticos tipados (TS/JSON) para proyectos y certificados, y llama a la API solo para contacto. El sitio funciona aunque la API esté caída.

**Estructura de carpetas:**

```
portfolio/
├─ apps/
│  ├─ web/                 # React + Vite + TS + Tailwind
│  │  ├─ public/cv/        # CV en PDF (ES / EN)
│  │  ├─ public/certs/     # imágenes o PDFs de certificados
│  │  └─ src/
│  │     ├─ components/    # UI reutilizable, en subcarpetas: ui/, layout/, toggles/, scene/, typewriter/
│  │     ├─ sections/      # una carpeta por sección: hero/ (con hero/scene/), about/, stack/...
│  │     ├─ data/          # por tema: site/ (nav, social, cv), hero/, about/, projects/, certificates.ts, stack/
│  │     ├─ locales/       # es/*.json, en/*.json
│  │     ├─ types/         # Project, Certificate, Skill, SkillGroup
│  │     ├─ hooks/         # layout/, motion/, typewriter/
│  │     └─ lib/           # ui/, scene/, typewriter/, routing/, seo/, i18n.ts, theme.ts; api client, utils
│  └─ api/                 # Node + Express + TS
│     └─ src/
│        ├─ routes/        # contact.routes.ts, health.routes.ts
│        ├─ controllers/
│        ├─ services/      # mail.service.ts
│        ├─ middlewares/   # rate-limit, error handler, validate
│        └─ config/        # env con Zod
├─ packages/
│  └─ shared/              # esquemas Zod y tipos compartidos (Localized<T>, contactSchema)
├─ .github/workflows/
└─ package.json            # npm workspaces
```

**Convención de carpetas en `apps/web/src`:** dentro de `components/`, `hooks/`, `data/`, `lib/` y `sections/` los archivos se agrupan en subcarpetas por tema (por ejemplo `components/ui/` o `hooks/motion/`), no se dejan sueltos. Un archivo nuevo va a la subcarpeta de lo que está relacionado; si no hay ninguna, se crea. Los imports usan siempre el alias `@/` con la ruta completa.

## 2. Organización en GitHub

- **Jerarquía:** módulo = Milestone; issue = tarea de 1 a 3 días; sub-issue = paso de 1 a 3 horas (checklist).
- **Nomenclatura de issues:** `[M3-02] Tarjeta de proyecto`.
- **Labels:** tipo (`feature`, `chore`, `bug`, `docs`, `test`, `devops`), área (`frontend`, `backend`, `infra`), prioridad (`P1`–`P3`), tamaño (`S`, `M`, `L`).
- **Ramas:** `main` = producción, protegida. Una rama por issue: `feature/M3-02-project-card`, `fix/M6-03-rate-limit`.
- **Pull requests:** uno por issue, con `Closes #N`. Solo squash merge; el título del PR sigue Conventional Commits.
- **Commits:** Conventional Commits → `feat(web): ...`, `fix(api): ...`, `chore: ...`. Scopes: `web`, `api`, `shared`, `ci`, `deps`.
- **Definición de terminado:** se ve bien en mobile y desktop, sin errores de TypeScript ni lint, tests pasando (si aplica), PR mergeado e issue cerrado.

## 3. Módulos 0 a 2

### Módulo 0 — Setup del proyecto

#### M0-01 · Repositorio y monorepo

- [x] Crear el repo `portfolio` con README, `.gitignore` de Node y licencia
- [x] Configurar npm workspaces (`apps/web`, `apps/api`, `packages/shared`)
- [x] Fijar versión de Node LTS (`.nvmrc` y `engines`)
- [x] Crear labels, milestones y el GitHub Project

#### M0-02 · Inicializar el front-end

- [x] `npm create vite@latest` con la plantilla `react-ts`
- [x] Instalar y configurar Tailwind CSS
- [x] Configurar alias de imports (`@/`) en Vite y `tsconfig`
- [x] Limpiar el boilerplate y dejar una página mínima

#### M0-03 · Inicializar la API

- [x] Express + TypeScript (`tsx` para desarrollo, `tsc` para build)
- [x] Endpoint `GET /api/health`
- [x] Validar variables de entorno con Zod y crear `.env.example`
- [x] CORS habilitado solo para el dominio del front

#### M0-04 · Calidad de código

- [x] ESLint + Prettier compartidos en todo el monorepo (la config de la raíz cubre `apps/web` y `apps/api`, y `packages/shared` apenas tenga su `tsconfig`)
- [x] Husky + lint-staged en el pre-commit
- [x] Scripts raíz: `dev`, `build`, `lint`, `test`, `typecheck`
- [x] commitlint para Conventional Commits (opcional)

### Módulo 1 — Diseño y layout base

#### M1-01 · Identidad visual

- [x] Paleta (primario, acento, neutros) para modo claro y oscuro
- [x] Tipografías de títulos y cuerpo, con su escala
- [x] Wireframe rápido de cada sección
- [x] Cargar los tokens en el `@theme` de Tailwind 4

#### M1-02 · Componentes UI base

- [x] `Button` con variantes (primary, secondary, ghost)
- [x] `Card`, `Badge` (tecnologías) y `SectionTitle`
- [x] `Container` / `Section` con espaciado consistente
- [x] Set de íconos (lucide-react o react-icons)

#### M1-03 · Layout y navegación

- [x] Navbar fija con links a cada sección y scroll suave
- [x] Menú hamburguesa en mobile
- [x] Resaltar la sección activa con IntersectionObserver
- [x] Footer con GitHub, LinkedIn y email

#### M1-04 · Modo oscuro

- [x] Toggle claro/oscuro con la variante `dark:` de Tailwind
- [x] Respetar `prefers-color-scheme` y guardar la elección en localStorage
- [x] Revisar contraste en ambos modos

### Módulo 2 — Sobre mí

#### M2-01 · Hero

- [x] Nombre, rol (Desarrollador Full-Stack) y una frase corta
- [x] ~~Foto o avatar optimizado (WebP, dimensiones fijas)~~ Descartado: el Hero es tipográfico, con el typewriter como protagonista y un paisaje animado de fondo (la terminal decorativa pasó a Sobre mí)
- [x] Botones "Ver proyectos" y "Descargar CV" (el de CV está en `data/site/cv.ts` y se muestra desde M5)
- [x] Links a GitHub y LinkedIn
- [x] Paisaje de fondo a la acuarela, inspirado en el estilo de Alan Lee (ilustración original, no una copia): roca con pluma, niebla y llanura de pasto ocre
- [x] Profundidad al hacer scroll en el Hero, junto con el parallax del cursor (hoy es el primer lugar del relevo de escenas, `mount-doom`, armado en M2-02)

> Relevo de escenas: el fondo es un solo viaje por la Tierra Media y una cámara pasa de un lugar al siguiente con el scroll, en profundidad (al bajar se aleja). Cada sección suma su lugar en `data/scene/places.ts` y lo dibuja dentro de `<ScenePlace id="...">`, con sus capas declaradas con `relayProps` (reglas en DESIGN.md, "Relevo de escenas al hacer scroll"). Solo el fondo se mueve; el contenido nunca.
> En celular (menos de 768 px) no hay relevo ni Lenis: cada sección lleva su escena como una imagen que scrollea con el contenido. Si se cambia el dibujo de una escena, hay que regenerar las imágenes de `public/scenes/` con `npm run scenes:render` (con `npm run dev` levantado y Chrome instalado).
> Decisión de Facundo: cada sección tiene su escena del Señor de los Anillos (mismo estilo acuarela y misma paleta que el Hero), en este orden: Hero → Monte del Destino, Sobre mí → Barad-dûr, Stack técnico → la Puerta Negra, Proyectos → Minas Tirith (muy alejada), Certificados → Rivendel, Contacto → la Comarca. El CV no tiene escena propia, porque es un botón y no una sección. Cada escena se dibuja cuando se arma su módulo; no por adelantado. El detalle de cada proyecto (Módulo 11) reutiliza Minas Tirith como fondo fijo.

#### M2-02 · Sección Sobre mí

- [x] Redactar la bio
- [x] Formación (UNCo) y experiencia
- [x] Layout texto + imagen responsive
- [x] Mostrar la terminal decorativa que ya está armada (`components/typewriter/TerminalWindow`, textos en `about.terminal`); se dispara con `ready` al entrar en pantalla
- [x] Fondo de Barad-dûr, la torre del Ojo, y el relevo de escenas con el scroll (`SceneStage`, `ScenePlace`, `useSceneRelay`, `data/scene/places.ts`): la cámara se aleja del Monte del Destino y la torre llega desde el frente
- [x] Scroll más pausado: pista de scroll entre el Hero y Sobre mí (`SceneRunway`) y scroll suave con la rueda en toda la página (Lenis, apagado con movimiento reducido)
- [x] Barad-dûr dibujada a partir de las proporciones de una miniatura de referencia: el Ojo al centro, entre los cuernos, en naranja encendido; piedra negra con pilares, costillas, rocas en bloques, torrecillas sueltas y fortaleza; la torre entera a la vista en Sobre mí; al llegar se funde como un solo cuerpo

> El stack técnico (antes M2-03) pasó a ser el Módulo 10, con sección propia. Los códigos M2-01, M2-02 y M2-05 no cambian. La línea de tiempo (M2-04) se descartó.

#### M2-05 · Experiencia desplegable y ajustes de Sobre mí

- [x] Experiencia desplegable: a la vista el puesto, la empresa y el período; al hacer clic, los detalles y las tareas
- [x] Dejar armada la forma para cargar después los textos de Sobre mí y Experiencia
- [x] Quitar la terminal decorativa de Sobre mí

#### M2-06 · Retrato

- [x] Retrato ilustrado en acuarela en Sobre mí, en WebP de 480×600, con texto alternativo en los dos idiomas
- [x] Imagen para compartir con el retrato, el nombre y "Software Developer" (reemplaza a la del Hero, de M7-01)

## 4. Módulos 3 a 5

### Módulo 3 — Proyectos

#### M3-01 · Modelo de datos

- [x] Tipo `Project` (id, slug, title, description, image, stack, repoUrl, demoUrl, featured, category, date)
- [x] Archivo `data/projects/projects.ts` tipado
- [x] Cargar proyectos reales: son 9 (por ejemplo NovaMarket), con 3 destacados

#### M3-02 · Tarjeta de proyecto

- [x] Imagen con lazy loading y proporción fija
- [x] Título, descripción corta y badges de tecnologías
- [x] Botones "Código" y "Demo" (este último solo si existe)
- [x] Estados hover y focus

#### M3-03 · Carrusel y filtros

- [x] Carrusel en forma de mazo, con flechas, arrastre y teclado
- [x] Efecto de reparto de izquierda a derecha al entrar en pantalla (sin movimiento con movimiento reducido)
- [x] Filtro por tecnología o categoría: pestañas de categoría y una terminal (`TechTerminal`) donde se escribe la tecnología; avisa si está en el stack, si se está aprendiendo o si no aparece, y `ls` y `clear` listan y limpian
- [x] Destacados en el medio del mazo: el orden es el del array de `data/projects/projects.ts`, de más viejo a más nuevo, y el campo `date` no se usa para ordenar
- [x] Mensaje cuando un filtro no devuelve resultados
- [x] Escena de Minas Tirith como lugar del relevo (`ScenePlace`), sin mover las tarjetas

> El detalle de proyecto (antes M3-04) pasó a ser el Módulo 11, con una página por proyecto. Los códigos M3-01 a M3-03 y M3-05 no cambian.

#### M3-05 · Capturas

- [x] Screenshots en WebP con tamaño homogéneo
- [x] Texto alternativo descriptivo en cada imagen

### Módulo 4 — Certificados

#### M4-01 · Modelo de datos

- [x] Reunir y digitalizar los certificados (imagen o PDF): cuatro imágenes WebP de 45 a 115 KB en `apps/web/public/certs/`; el de TodoCode es una captura de la página del certificado, porque la plataforma solo lo ofrece en HTML
- [x] Tipo `Certificate` (id, title, issuer, date, credentialUrl, file, skills): `skills` usa `SkillId`, derivado de `data/stack/skills.ts`, así TypeScript marca una skill inexistente (reemplaza al test de la issue); `file` es imagen o PDF
- [x] Archivo `data/certificates.ts`: queda en `data/certificates/certificates.ts`, por la regla de subcarpetas por tema

#### M4-03 · Listado

- [x] Fila de cada certificado: miniatura (4:3), título, emisor en texto (sin logo) y fecha formateada con `Intl.DateTimeFormat`; hasta M4-04 la miniatura es solo una imagen
- [x] Tags de skills relacionadas (en celular no se muestran en la fila)
- [x] Enlace "Ver credencial" (un ícono a la derecha de la fila), que no se dibuja si el certificado no tiene `credentialUrl`
- [x] Ordenar por fecha (más reciente primero); sin agrupar por año, porque la fecha ya está en cada fila
- [x] Filtro por emisor con chips (Todos más un chip por emisor, tomados de los datos); las skills se muestran como tags pero no filtran
- [x] "Ver más" si hay muchos certificados (a partir de 6)
- [x] Escena de Rivendel como lugar del relevo (`ScenePlace`), sin mover la lista

> La fila de certificado (antes M4-02) pasó a M4-03: sola no se podía ver, porque la sección todavía no está montada, y su forma depende del panel y los chips. Los códigos M4-01, M4-03 y M4-04 no cambian.

#### M4-04 · Visor

- [x] La miniatura de cada fila pasa a ser el botón que abre el visor
- [x] Modal que muestra la imagen o el PDF ampliado
- [x] Cerrar con Esc y con clic afuera; foco atrapado dentro del modal

### Módulo 5 — Descargar CV

#### M5-01 · Preparar el CV

- [x] Actualizar el contenido y alinearlo con el portfolio
- [x] Exportar un PDF liviano (menos de 1 MB): cada uno pesa unos 65 KB, con texto seleccionable
- [x] Versión en español y en inglés
- [x] ~~Nombre claro: `CV-Facundo-Ledesma-FullStack.pdf`~~ Se mantienen los nombres de los archivos exportados: `LedesmaFacundoCV.pdf` (es) y `LedesmaFacundoCVEn.pdf` (en), en `apps/web/public/cv/`

#### M5-02 · Botón de descarga

- [x] `<a href="/cv/..." download>` en la navbar y en el footer (y en el hero), con un solo componente, `DownloadCvButton`
- [x] Descarga la versión del idioma activo
- [x] Ícono y texto accesible

> Las métricas de descargas (antes M5-03) se descartaron.

## 5. Módulos 6 a 8

### Módulo 6 — Contacto (front + API)

#### M6-01 · Esquema compartido

- [x] `contactSchema` con Zod en `packages/shared` (name, email, message): rechaza saltos de línea y caracteres de control en nombre y email; los mensajes de error son claves de i18n
- [x] Campo honeypot para frenar bots: `website` acepta cualquier texto, así un bot no recibe un error; la API responde éxito sin enviar nada (M6-03)
- [x] Exportar el tipo inferido para front y back (`ContactInput`)

#### M6-02 · Formulario en el front

- [x] react-hook-form + `zodResolver`
- [x] Errores inline debajo de cada campo
- [x] Estados: enviando, éxito y error
- [x] Deshabilitar el botón mientras envía
- [x] Escena de la Comarca como lugar del relevo (`ScenePlace`), sin mover el formulario

#### M6-03 · Endpoint en la API

- [x] `POST /api/contact` con middleware de validación
- [x] Rate limit con express-rate-limit: 5 envíos cada 15 minutos por IP en `POST /api/contact`
- [x] Contra spam: tope global de 50 envíos por día, para no agotar la cuota de Gmail; rechazar con aviso los mensajes con más de 3 enlaces; no mandar copia ni confirmación al remitente, así el formulario no sirve para enviar correo a terceros
- [x] Helmet y manejador de errores centralizado
- [x] Honeypot: si `website` llega con texto, responder éxito sin enviar
- [x] Cuerpo solo JSON y con límite de tamaño (`express.json({ limit: '10kb' })`)
- [x] Errores genéricos hacia afuera, sin trazas ni detalles del SMTP

#### M6-04 · Servicio de email

- [x] `mail.service.ts` con Nodemailer por SMTP de Gmail (puerto 465, TLS, contraseña de aplicación)
- [x] Plantilla simple del mensaje, con `reply-to` del remitente
- [x] Credenciales solo en variables de entorno, validadas con Zod y sumadas a `.env.example`
- [x] Contra inyección: `from` y `to` fijos desde el entorno; `replyTo` como objeto `{ name, address }`, nunca un texto armado; solo `text`, sin `html`; nunca pasar `req.body` entero; `disableFileAccess` y `disableUrlAccess`
- [x] No registrar credenciales ni el contenido de los mensajes; `npm audit` al sumar Nodemailer
- [x] Cuenta de Gmail dedicada solo al envío: la contraseña de aplicación da acceso a todo el correo de la cuenta.
- [x] Tiempos límite en la conexión SMTP, para que los pedidos no se acumulen si Gmail no responde
- [x] Asunto con el prefijo `[Portfolio]`, para reconocer los mensajes del formulario y tratar sus enlaces con cuidado

#### M6-05 · Tests de la API

- [x] Vitest + Supertest: caso válido, datos inválidos y rate limit
- [x] Mock del servicio de email
- [x] Casos de inyección: saltos de línea en nombre y email, listas de direcciones, claves extra (`bcc`, `attachments`), honeypot y cuerpo demasiado grande

#### M6-06 · Vías alternativas

- [x] Links a email y LinkedIn
- [x] Botón "Copiar email" con aviso de copiado

#### M6-07 · Estilo del correo de contacto

- [x] Plantilla HTML con los colores principales, con estilos en línea y sin imágenes ni fuentes externas
- [x] Texto del correo: título, nombre, email, mensaje e indicación de que se puede responder directamente
- [x] Datos del formulario escapados, sin convertir en links lo que escriba la persona
- [x] Versión de texto plano junto al HTML
- [x] Tests de la plantilla y del escapado

### Módulo 7 — Calidad, SEO y accesibilidad

#### M7-01 · SEO

- [x] Title y meta description (desde M9-06)
- [x] Open Graph con imagen para compartir en LinkedIn: `public/og.jpg` (1200×630, una sola para los dos idiomas, con el retrato y "Software Developer" (desde M2-06)), con `og:image` y `twitter:card`; falta probarla con el inspector de LinkedIn cuando el sitio esté publicado
- [x] Prerender del `<head>` de cada ruta, para que el Open Graph esté en el HTML estático (desde M9-06)
- [x] Favicon: el Anillo Único en Amber Red, en `favicon.svg`, con `favicon.ico` y `apple-touch-icon.png` (`sitemap.xml` y `robots.txt` ya salen del build, desde M9-06)

#### M7-02 · Accesibilidad

- [x] HTML semántico (header, nav, main, section, footer)
- [x] Navegación completa por teclado y foco visible
- [x] `aria-label` en botones de íconos y contraste AA

#### M7-03 · Performance

- [x] Lighthouse por encima de 90 en las cuatro categorías: medido sobre el build en local, con 100 en accesibilidad, buenas prácticas y SEO, y 91 a 99 en performance; para eso los dibujos de las escenas se cargan aparte, así en celular no se descargan ni se calculan. Volver a medir en producción
- [x] Imágenes optimizadas y lazy loading
- [x] Fuentes con `font-display: swap` y code splitting de lo opcional (visores y lógica del formulario; el detalle de proyecto queda en el bundle principal porque separarlo no mejoraba nada)

#### M7-04 · Tests del front

- [x] Infraestructura: Vitest, Testing Library y jsdom en `apps/web`, con su script `test` (armada en M10-04); desde acá cada feature nueva suma sus tests
- [x] Vitest + Testing Library en `ContactForm` y en los filtros
- [x] Test de render de cada sección

#### M7-05 · QA responsive

- [x] Revisar en 360 px, tablet y desktop
- [x] Probar en Chrome, Firefox y un navegador móvil
- [x] Probar el relevo de escenas, el parallax del cursor y las animaciones del Hero en Safari, Firefox y un móvil real (táctil), y medir el scroll en un teléfono de gama media

### Módulo 8 — Deploy y CI/CD

> Docker (antes M8-01) se descartó: el front y la API van a Vercel, que corre Express como función y no necesita una imagen. Los códigos M8-02 a M8-06 no cambian.

#### M8-02 · Integración continua

- [x] Workflow de GitHub Actions en cada PR: install, lint, typecheck, test y build
- [x] Caché de dependencias de npm
- [x] Proteger `main`: merge solo con CI en verde

#### M8-03 · Deploy del front

Se hace recién cuando el sitio está completo; la preview automática por PR espera con él.

- [x] Proyecto en Vercel para `apps/web`
- [x] URLs limpias (`/es` sirve `es.html` y `/es/projects/smg` sirve su archivo) y, para lo que no tenga archivo, reescritura a `index.html`, que resuelve las direcciones sin idioma
- [x] Variable `VITE_API_URL` por entorno
- [x] Preview automática por PR
- [x] Cabeceras de seguridad en el hosting (Helmet solo cubre la API): CSP, HSTS, `X-Content-Type-Options: nosniff` y `Referrer-Policy`
- [x] La CSP permite la URL de la API (`connect-src`), las imágenes `data:` del grano, los `iframe` del propio sitio (visor de PDF) y, si hay video (M11-06), el dominio del reproductor en `frame-src`; probar que no rompa estilos ni animaciones

#### M8-04 · Deploy de la API

- [x] Segundo proyecto de Vercel desde el mismo repo, con raíz en `apps/api`, que corre Express como función
- [x] Contra spam: guardar los contadores del rate limit en un Redis externo (Upstash), porque en Vercel puede haber varias instancias y se reinician
- [x] Secrets configurados en la plataforma
- [x] Sin trazas de error hacia afuera (las corta el manejador de errores); `NODE_ENV` no se carga a mano en Vercel, porque npm saltearía las dependencias de desarrollo y el build fallaría
- [x] Comprobar que `/api/health` responde ya desplegada
- [x] Contra spam: configurar `trust proxy` con la cantidad exacta de proxies de la plataforma, para que el rate limit vea la IP real y no se pueda falsear con `X-Forwarded-For`
- [x] Contra spam: probar los dos límites ya desplegados (el de IP, con 6 envíos en la preview; el diario cuenta en Redis y su tope de 50 lo cubren los tests)
- [ ] Si igual llega spam, sumar Cloudflare Turnstile al formulario

> Dominio propio (antes M8-05) se descartó: no se va a renovar, así que el sitio y la API usan las direcciones `.vercel.app`. El código M8-06 no cambia.

#### M8-06 · Monitoreo y documentación

- [ ] Analytics liviano (Umami o Plausible)
- [ ] Monitor de uptime para la API
- [ ] README con capturas, stack y cómo correr el proyecto

## 6. Módulo 9 — Inglés / Español

**Enfoque:** react-i18next con archivos JSON por idioma y claves tipadas. Los datos (proyectos, certificados, skills) guardan cada texto en los dos idiomas. M9-01 y M9-02 se hacen junto con el Módulo 1, así todos los textos nacen como claves.

#### M9-01 · Configuración base de i18n

- [x] Instalar `i18next`, `react-i18next` e `i18next-browser-languagedetector`
- [x] Crear `src/locales/es/*.json` y `src/locales/en/*.json`, un namespace por sección (common, nav, hero, about, stack, projects, certificates, contact)
- [x] Tipar las claves (declaración de módulo de i18next) para que TypeScript marque las claves inexistentes
- [x] Actualizar `<html lang>` cuando cambia el idioma

#### M9-02 · Selector de idioma

- [x] Botón ES / EN en la navbar y en el menú mobile
- [x] Detectar el idioma del navegador la primera vez
- [x] Guardar la elección en localStorage
- [x] Cambio sin recargar la página y con `aria-label` descriptivo

#### M9-03 · Traducir los textos de la UI

- [x] Reemplazar todo texto fijo de los componentes por `t('clave')`
- [x] Interpolación y plurales
- [x] Revisar que los textos en inglés no rompan el layout

#### M9-04 · Contenido traducible

- [x] Tipo `Localized<T> = { es: T; en: T }` en `packages/shared`
- [x] Usarlo en `Project`, `Certificate` y `Skill` (títulos y descripciones): `Skill` conserva `name` como texto simple, porque son nombres propios; lo traducible es la etiqueta y la nota de cada grupo (`SkillSection`)
- [x] Helper `useLocalized()` que devuelve el texto según el idioma activo
- [x] Traducir descripciones de proyectos y bio

#### M9-05 · Fechas, CV, formulario y emails

- [x] `Intl.DateTimeFormat` con el idioma activo (`es-AR` / `en-US`), en `lib/format/` (desde M4-03)
- [x] Mensajes de error de Zod traducidos en el formulario (claves de i18n desde M6-01, traducidas con `translateFieldError`)
- [x] El formulario manda el idioma (`lang`, opcional) y el correo indica en cuál usó el sitio quien escribe

> El CV en el idioma elegido ya está resuelto en M5-02. La API no traduce sus respuestas: devuelve claves de i18n que el front ya muestra en el idioma activo, y el correo queda en español porque solo le llega a Facundo.

#### M9-06 · SEO multilenguaje

- [x] Rutas `/es` y `/en`: `/` y las direcciones sin idioma redirigen según el idioma detectado; el idioma lo define la URL, y el selector pasa a la otra versión sin mover el scroll ni sumar historial. Los links internos se arman en `lib/routing/`
- [x] Prerender del `<head>` de `/es`, `/en` y las rutas de proyecto (`plugins/prerender.ts`): un HTML por ruta, porque los crawlers no ejecutan JavaScript y sin esto no verían `hreflang`, `og:locale` ni el Open Graph. El cuerpo lo sigue dibujando React
- [x] Etiquetas `hreflang` (`es`, `en` y `x-default`, que apunta a la versión en español) y `og:locale`, con URL canónica; el dominio está en `data/site/seo.ts`
- [x] Title y meta description traducidos; en las páginas de proyecto salen del título y la descripción corta del proyecto
- [x] `sitemap.xml` con ambas versiones y `robots.txt`: se generan en el build desde los datos, así un proyecto nuevo entra solo

#### M9-07 · Control de traducciones

- [x] Script que compara las claves de `es` y `en` y falla si falta alguna (`npm run i18n:check`, en `scripts/check-i18n.mjs`); un texto vacío cuenta como faltante
- [x] Sumarlo como paso del CI

## 7. Módulo 10 — Stack técnico

**Enfoque:** una sección propia con las tecnologías que manejo, agrupadas en **Lenguajes, Front-End, Back-End, Databases, Herramientas y Aprendiendo**. Los datos viven en `data/stack/` (tipados, con textos `Localized`) y la sección solo los renderiza. Reemplaza al antiguo M2-03 y se hace junto con el Módulo 2. Sus textos nacen como claves de i18n (namespace `stack`).

#### M10-01 · Modelo de datos del stack

- [x] Tipos `SkillGroup` (`languages`, `frontend`, `backend`, `databases`, `tools`) y `Skill` (id, name, group, icon, `learning`) en `types/`
- [x] Archivo `data/stack/skills.ts` tipado: el grupo Aprendiendo se arma con las skills marcadas `learning: true`
- [x] Nombres de grupo y notas opcionales como `Localized<string>`
- [x] Cargar mis tecnologías reales en cada grupo

#### M10-02 · Componentes del stack

- [x] `SkillBadge` (ícono + nombre): el ícono es decorativo (`aria-hidden`) y el nombre va como texto
- [x] `SkillGroup`: título + lista semántica (`<ul>`) de badges
- [x] Mapa de íconos (devicon o simple-icons vía react-icons) con fallback para tecnologías sin ícono
- [x] Variante visual para "Aprendiendo", distinguible sin depender solo del color
- [x] Grupos en tarjetas apiladas: cada gesto de scroll trae una (en táctil o con movimiento reducido, en lista)

#### M10-03 · Sección Stack técnico

- [x] Sección `Stack` con los 6 grupos apilados: el nombre del grupo y debajo sus tecnologías
- [x] Títulos y textos con `t('stack.*')` en español e inglés
- [x] Link "Stack" en la navbar y el menú mobile, con ancla y resaltado de sección activa
- [x] Ubicarla entre Sobre mí y Proyectos
- [x] Escena de la Puerta Negra como lugar del relevo (`ScenePlace`)

#### M10-04 · Tests y accesibilidad del stack

- [x] Test: se renderizan los 6 grupos y ninguno queda vacío
- [x] Test: una skill con `learning: true` aparece solo en Aprendiendo
- [x] Revisar contraste en modo claro y oscuro, y lectura con lector de pantalla

> La infraestructura de tests es el primer ítem de M7-04 y se armó acá, porque este es el primer test de `apps/web`.

> El buscador de tecnologías en la terminal (antes M10-05) ya está cubierto por la terminal de Proyectos (M3-03).

## 8. Módulo 11 — Detalle de proyecto

**Enfoque:** cada proyecto tiene su propia página, `/es/projects/:slug` y `/en/projects/:slug`, para quien quiera saber más: de qué trata, cómo se implementó y cómo se desplegó. Las tarjetas siguen en el home (M3), con Minas Tirith de fondo; el detalle reutiliza esa misma escena de Minas Tirith como fondo fijo. Reemplaza al antiguo M3-04 y depende de M3-01, M3-02 y M3-03. Los datos son `Localized` y los textos nacen como claves de i18n.

#### M11-01 · Ruta y navegación

- [x] Instalar `react-router` y la ruta `/projects/:slug`, con el home en `/`
- [x] Las tarjetas de M3-02 enlazan al detalle; "Código" y "Demo" siguen yendo directo
- [x] Un slug inexistente muestra un aviso con el link para volver a Proyectos
- [x] "Volver a proyectos" regresa al home en `#projects`, con el scroll en su lugar
- [x] La navbar y el footer funcionan en el detalle: los links de sección llevan al home

Lo que falta de M11: M11-06, opcional.

#### M11-02 · Contenido del detalle

- [x] Ampliar `Project` con campos opcionales `Localized`: `overview` (de qué trata), `implementation`, `deployment`, `challenges` y `learnings` (tipo `ProjectTopic`; el orden de los bloques está en `data/projects/topics.ts`)
- [x] Cargar el detalle de los proyectos reales de M3-01: son borradores de `overview`, `implementation` y, donde se pudo comprobar, `deployment`, uno por archivo en `data/projects/details/`; `challenges` y `learnings` quedan para escribirlos en primera persona
- [x] Página con un bloque por tema, sus links a código y demo, y los badges de tecnologías
- [x] Los bloques sin dato no se dibujan

#### M11-03 · Galería de capturas

Alcance reducido: hoy cada proyecto tiene una sola captura (`image`), así que arranca con una captura ampliable. La galería de varias queda como opcional, para cuando haya más imágenes.

- [x] Ampliar la captura del detalle con el visor modal de Certificados (`Modal`, `useModalDialog`): cierre con Esc y con clic afuera, y foco atrapado
- [x] La captura conserva su `alt`, el lazy loading y la proporción fija
- [ ] Galería de varias capturas (opcional): solo si se suman más por proyecto; entonces `Project` pasa a una lista de capturas, con miniaturas y navegación por teclado

#### M11-04 · Fondo del detalle

- [x] Usar la escena de Minas Tirith de M3-03 como fondo fijo del detalle, detrás de la página: en escritorio la escena se ve nítida a pantalla completa, con el texto en un panel sólido a la izquierda y la captura flotando a la derecha; en celular, una franja alta arriba que se funde con el fondo (`ProjectVeil`, `CITY_STRIP_TALL`)
- [x] Un `SceneStage` con un solo lugar, sin relevo: `SceneStage` recibe los lugares por prop y el detalle usa `detailPlaces`
- [x] ~~Parallax del cursor y movimiento reducido respetados; el contenido nunca se mueve~~ Descartado: la escena queda quieta, igual que Proyectos en el home; el contenido nunca se mueve

> El título y la imagen para compartir de cada proyecto (antes M11-05) se descartaron.

#### M11-06 · Video del flujo (opcional)

**Enfoque:** un video corto por proyecto destacado (SMG, NovaMarket y Vitae Salud) que muestre el flujo funcionando, de 60 a 90 segundos: el problema (10 s), el flujo principal (unos 50 s) y una decisión técnica (15 s). Complementa a la captura, no la reemplaza: la tarjeta y la cabecera del detalle siguen usando la imagen. No se construye antes de tener grabado al menos un video, para diseñar el bloque con el material real. Depende de M11-02 y M11-03.

- [ ] Grabar el video de al menos un destacado, con subtítulos en español e inglés
- [ ] Subirlo a YouTube como no listado y guardar sus datos en `data/projects/`: campo `video` opcional en `Project`, con la URL, el título `Localized` y la duración
- [ ] Bloque del detalle con una portada y el botón de reproducir, que carga el reproductor (`youtube-nocookie`) solo al hacer clic; los proyectos sin video no dibujan el bloque
- [ ] Accesibilidad y textos: título del `iframe`, botón con `aria-label` y textos en español e inglés
- [ ] Enlace opcional a un recorrido técnico largo, aparte y sin incrustarlo

> El dominio del reproductor en la CSP (`frame-src`) se configura en M8-03.

## 9. Roadmap

| Semana | Módulos                | Resultado                                                                                                           |
| ------ | ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1      | M0 + M8-02             | Monorepo, front y API corriendo en local, CI básico en verde                                                        |
| 2      | M1 + M9-01 + M9-02     | Diseño definido, componentes base, navbar, modo oscuro, i18n base                                                   |
| 3      | M2 + M10 + M5          | Hero, Sobre mí, stack técnico y CV descargable (solo en local)                                                      |
| 4      | M3 + M11               | Proyectos con filtros en el home y una página de detalle por cada uno (M11-06 pendiente)                            |
| 5      | M4                     | Sección de certificados con visor                                                                                   |
| 6      | M6                     | Formulario de contacto funcionando de punta a punta                                                                 |
| 7      | M9-03 a M9-07 + M10-04 | Sitio completo en los dos idiomas, rutas `/es` y `/en`, y tests del stack con la infraestructura de tests del front |
| 8      | M7                     | SEO (con prerender), accesibilidad, performance y tests                                                             |
| 9      | M8-03, M8-04 y M8-06   | Todo publicado: front y API en Vercel, con sus direcciones `.vercel.app`                                            |

**Prioridades:**

- MVP: Hero, Sobre mí, Stack técnico, Proyectos con su detalle, CV y contacto por email. Certificados, backend y extras se suman después.
- Opcionales (solo si sobra tiempo): M11-06.
- No se publica nada hasta terminar los módulos 0 a 7 y el 9: el deploy (M8-03, M8-04 y M8-06) va al final. Mientras tanto, el sitio se mide y se prueba en local (`npm run build` y `vite preview`, también desde el teléfono por la red local).

## 10. Ideas para más adelante (fuera del alcance actual)

| Idea                                                                                  | Qué aporta                               | Esfuerzo |
| ------------------------------------------------------------------------------------- | ---------------------------------------- | -------- |
| ⭐ Panel admin para cargar proyectos y certificados (login JWT, Postgres + Prisma)    | Back-end real: auth, CRUD, base de datos | L        |
| ⭐ Página `/status` con versión desplegada (commit), uptime de la API y estado del CI | DevOps visible                           | M        |
| ⭐ API documentada con OpenAPI / Swagger                                              | Prolijidad de back-end                   | S        |
| Stats de GitHub en vivo vía la API de GitHub, con caché en el back                    | Contenido que se actualiza solo          | M        |
| Blog o notas técnicas en MDX, con RSS                                                 | SEO y comunicación técnica               | M        |
| Casos de estudio por proyecto                                                         | Más valor que una lista de tarjetas      | S        |
| Página `/now`                                                                         | Siempre vigente                          | S        |
| Badge "Disponible para trabajar" + agendar llamada (Cal.com)                          | Facilita el contacto                     | S        |
| Cloudflare Turnstile en el formulario                                                 | Menos spam                               | S        |
| CV generado desde los mismos datos del sitio                                          | Un solo origen de verdad                 | M        |
| Paleta de comandos (Ctrl + K)                                                         | Detalle de UX                            | S        |
| Modo terminal (`about`, `projects`)                                                   | Easter egg                               | M        |
| PWA y View Transitions API                                                            | Instalable y transiciones suaves         | S        |
| Recomendaciones reales de LinkedIn (con permiso)                                      | Prueba social                            | S        |
