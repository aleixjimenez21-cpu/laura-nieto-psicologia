# JN Alcover · Psicología

Web del centro de psicología JN Alcover (Alcover, Tarragona), dirigido por
Laura Nieto Presa, Psicóloga General Sanitaria.

**Stack:** Next.js 16 (App Router, Turbopack) · TypeScript · Tailwind CSS v4 · Framer Motion.
49 páginas estáticas, sin base de datos ni dependencias de terceros en runtime.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint         # también: npm run typecheck
python3 scripts/build-preview.py   # vista previa de la Home en un único HTML
```

Variable opcional: `NEXT_PUBLIC_SITE_URL` con el dominio definitivo. La usan el sitemap,
las URL canónicas, Open Graph y los datos estructurados.

---

## Dirección artística: "Actos"

La Home se recorre como una película dividida en actos, alternando papel cálido y
oscuro cinematográfico. El contraste luz/oscuridad es lo que da el ritmo, así que
los cambios de fondo pasan siempre por el componente `Act` y nunca se aplican
sueltos en una sección.

```
I    Hero ....................... luz     el plano de apertura, foto a sangre
II   Pausa ...................... OSCURO  un silencio a pantalla completa
III  Selector · Áreas ........... luz     reconocerse y explorar
IV   Manifiesto ................. OSCURO  cómo se entiende la terapia
V    Laura · Pasos · Modalidades  luz     quién, cómo y dónde
     Recursos · FAQ
VI   Cierre ..................... OSCURO  la petición de cita, sin prisa
```

Piezas que sostienen la dirección:

- **`Cinema`** — la fotografía no aparece con un fundido: se **abre** desde una
  rendija horizontal, como un telón o el diafragma de una lente. Soporta
  encuadres (incluido el panorámico 2.39:1), parallax, grano, viñeta y un
  degradado inferior (`scrim`) que garantiza el contraste del texto encima sin
  apagar la foto.
- **Grano y viñeta** — solo en los actos oscuros, donde se perciben de verdad.
  Son una imagen SVG estática, no un filtro en vivo: no cuestan rendimiento.
- **Respiración** — único movimiento que se reproduce solo, en el hero y el cierre.
- **Sección sticky** de "Cómo empezar": el número 01→04 cambia con el scroll.

### Paletas alternativas

Todo el color vive en los tokens de `src/app/globals.css`, así que cambiar de
paleta es sustituir un bloque sin tocar un componente. En `src/app/themes.css`
quedan documentadas y listas tres variantes: **Nocturno integral**, **Luz total**
y **Tinta fría**, cada una con lo que habría que ajustar además de los colores.

---

## Estructura

```
src/
  app/                   rutas, metadata, sitemap, robots, fuentes autoalojadas
    globals.css          tokens del design system (color, tipografía, movimiento)
    themes.css           paletas alternativas (no se importa)
  components/
    layout/              Header, MobileMenu, Footer, PageHero, StickyActions
    sections/            una sección de la Home por archivo + CtaBand, ContactForm
    pages/               plantillas reutilizables: área, subtema, artículo
    ui/                  Cinema, Act, CtaLink, Reveal, LineReveal, Accordion,
                         Breadcrumbs, Prose, Divider, Pending, ImageSlot
    seo/JsonLd.tsx       serializa los datos estructurados
  content/               TODO el texto y los datos, separados del diseño
  lib/                   seo.ts (metadata y schema.org) · motion.ts · cn.ts
```

**El contenido es la fuente de verdad.** Las rutas, el sitemap, los metadatos, el
enlazado interno y los datos estructurados se derivan de `src/content`. Añadir un
área, un subtema o un artículo es añadirlo ahí: la página, su URL, su entrada en
el sitemap y su schema aparecen solos.

---

## SEO y conversión

| Qué | Dónde |
|---|---|
| 23 subpáginas de áreas indexables | `/adultos/ansiedad-y-estres`, `/pareja/celos`… |
| 8 artículos completos | `/blog/[slug]` |
| Metadata, canonical y Open Graph | `lib/seo.ts`, una sola fuente |
| Datos estructurados en `@graph` | `Psychologist` + `LocalBusiness`, `Service`, `Article`, `FAQPage`, `HowTo`, `BreadcrumbList`, `Blog`, `WebSite` |
| Migas de pan visibles y en schema | `Breadcrumbs`, mismos datos |
| Sitemap y robots | `app/sitemap.ts`, `app/robots.ts` (legales en `disallow`) |
| Enlazado interno | cada subtema enlaza al resto de su área; cada artículo, a sus áreas |
| Conversión | CTA fijo en móvil con WhatsApp y llamada, formulario con el motivo preseleccionado desde el selector emocional, CTA al cierre de cada página |

Los datos estructurados **solo emiten campos con datos reales**: teléfono, email,
dirección y horario aparecen automáticamente en cuanto se rellenan, y no antes.

---

## Pendiente de datos y assets

Buscar `TODO(DATOS REALES)`, `TODO(ASSETS)` e `TODO(INTEGRACIÓN)` en el código,
o `data-pending` en el DOM.

**Datos** — todos en `src/content/site.ts`. Ya están el nombre del centro y la
dirección (Carrer Doctor Pere Güell, 3 · Alcover, Tarragona). Faltan: teléfono,
WhatsApp, email, horario, enlace de Google Maps, nº de colegiada y el dominio.
El código postal (43460) está puesto pero marcado `TODO(REVISAR)`: conviene
confirmarlo. En `src/content/articles.ts`, las fechas de los 8 artículos.

**Assets** — el logotipo está integrado en cabecera, pie y favicon
(`/public/images/logo-jn-alcover.png`, recortado del original con fondo
transparente). Conviene sustituirlo por el **SVG vectorial** cuando exista, para
que sea nítido a cualquier tamaño. Las cuatro fotografías están puestas: sala de
espera, panorámica del centro, retrato de Laura y el rincón de sesión online.
Falta solo la imagen social 1200×630 en `/public/og.jpg`. Para añadir una foto:
déjala en `/public/images` y regístrala en `src/content/photos.ts`.

**Identidad** — el logotipo lleva sus propios colores (azul marino, granate y
grafito). Para que no compitan con la paleta cálida de la web se usa siempre a
tamaño pequeño y junto al nombre en la tipografía del sitio: la marca se
reconoce, pero el protagonismo sigue siendo de la fotografía y el texto.

**Integración** — el formulario de contacto todavía no envía: al pulsar avisa y
redirige a teléfono o WhatsApp, para no dar por enviada una solicitud que se
perdería. Falta conectar `handleSubmit` en `components/sections/ContactForm.tsx` y
revisar el consentimiento con la política de privacidad definitiva. Las tres
páginas legales son provisionales y están en `noindex`.

---

## Accesibilidad

Contraste AA, navegación completa por teclado, foco visible, HTML semántico, un
solo `h1` por página, ARIA en pestañas, acordeones y menú (con foco atrapado y
cierre con Escape), y `prefers-reduced-motion` respetado: con la preferencia
activada no hay desplazamientos ni parallax, y todo el contenido es legible.
