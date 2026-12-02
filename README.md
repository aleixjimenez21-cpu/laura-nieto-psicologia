# JN Alcover · Psicología

Web del centro de psicología JN Alcover (Alcover, Tarragona). Next.js 16
con App Router, Tailwind CSS v4 y export estático. **Bilingüe**:
castellano en la raíz y catalán bajo `/ca/`.

## Puesta en marcha

```bash
npm install
npm run dev            # castellano, http://localhost:3000
npm run dev:ca         # catalán, http://localhost:3000/ca
```

## Generar el sitio estático

```bash
scripts/build-bilingue.sh            # → sitio-estatico/
```

Hace dos builds del mismo código (`NEXT_PUBLIC_LOCALE=es|ca`) y monta el
catalán dentro de `/ca`. Lo que se sube al hosting es esa carpeta tal
cual: son ficheros estáticos, sin servidor Node detrás.

Para una vista previa servida desde una subcarpeta (no desde la raíz de
un dominio), pasa la copia por:

```bash
python3 scripts/empaquetar-preview.py sitio-estatico
```

Eso reescribe las rutas a relativas. **No se usa para el despliegue
real**, donde las rutas absolutas ya son correctas.

## Cómo está organizado

```
src/content/     Todo el texto. Es la fuente de verdad: de aquí salen las
                 rutas, el sitemap, los metadatos y los datos estructurados.
src/components/  ui/ (piezas), sections/ (bloques de la Home),
                 layout/ (cabecera, pie), pages/ (plantillas de página)
src/lib/seo.ts   Títulos, canonical, hreflang y JSON-LD
src/app/         Rutas (App Router)
```

### Idiomas

`src/content/locale.ts` decide el idioma del build. Cada módulo de
contenido declara sus dos versiones con `pick(castellano, catalán)`, así
que **ningún componente sabe en qué idioma está**. El blog, por ser
mucho texto, vive en dos ficheros separados (`articles.es.ts` y
`articles.ca.ts`) para poder revisar la traducción de un tirón.

Los slugs son los mismos en los dos idiomas porque los define el árbol de
carpetas de `src/app`. El `hreflang` y el idioma del contenido, que es lo
que pesa en indexación, sí están resueltos.

## Antes de publicar

Busca `TODO(` en el código. Los pendientes principales:

- **`TODO(DATOS REALES)`** en `src/content/site.ts`: teléfono, WhatsApp,
  email, horario y número de colegiada. Mientras estén a `null`, la web
  muestra un marcador entre corchetes y los datos estructurados
  simplemente omiten ese campo, en vez de inventarlo.
- **`TODO(REVISAR)`**: el código postal y toda la traducción al catalán,
  pendientes de confirmar con el centro.
- **`TODO(ASSETS)`**: imagen para redes (`/public/og.jpg`) y versión SVG
  del logotipo.
- **`TODO(INTEGRACIÓN)`**: el formulario de contacto todavía no envía;
  muestra un aviso y redirige a teléfono o WhatsApp.
- **`TODO(PÁGINA)`**: aviso legal, privacidad y cookies son provisionales
  y están marcadas como `noindex`.
- **Dominio**: define `NEXT_PUBLIC_SITE_URL` con el dominio definitivo.
  Sin eso, el canonical y el sitemap apuntan a un dominio de ejemplo.

## Criterios de contenido

Los textos de áreas, artículos, FAQ y presentación los facilitó el
centro y se publican íntegros: no se reescriben ni se resumen sin
autorización. No se inventan datos de contacto, precios, horarios,
testimonios, estadísticas ni años de experiencia. El selector de la
portada orienta hacia contenidos y **no diagnostica**.
