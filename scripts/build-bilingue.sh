#!/usr/bin/env bash
# ---------------------------------------------------------------------
# Genera el sitio estático bilingüe.
#
#   castellano  →  <salida>/              (raíz)
#   catalán     →  <salida>/ca/           (basePath /ca)
#
# Son dos builds del MISMO código: el idioma lo elige NEXT_PUBLIC_LOCALE
# y `basePath` se encarga de prefijar enlaces y assets del build catalán,
# así que no hay plantillas duplicadas que mantener.
#
# Uso:  scripts/build-bilingue.sh [directorio-de-salida]
#
# Si el sitio NO se sirve en la raíz de un dominio sino dentro de una
# subcarpeta —como en GitHub Pages, que lo publica en
# /nombre-del-repositorio/— hay que decirlo, o todos los enlaces y
# assets apuntarán a una raíz que allí no existe y la página saldrá sin
# estilos:
#
#   SITE_BASE=/laura-nieto-psicologia scripts/build-bilingue.sh salida/
# ---------------------------------------------------------------------
set -euo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TRABAJO="$RAIZ/.export/p"
SALIDA="${1:-$RAIZ/sitio-estatico}"

# 1. Copia de trabajo: el export necesita su propia configuración y no
#    conviene tocar la del proyecto, que es la que usa `next dev`.
mkdir -p "$TRABAJO"
rm -rf "$TRABAJO/src" "$TRABAJO/public"
cp -r "$RAIZ/src" "$RAIZ/public" "$TRABAJO/"
cp "$RAIZ/next.config.ts" "$RAIZ/package.json" "$RAIZ/tsconfig.json" \
   "$RAIZ/postcss.config.mjs" "$RAIZ/eslint.config.mjs" "$RAIZ/next-env.d.ts" "$TRABAJO/"

cd "$TRABAJO"

# Prefijo común a los dos idiomas. Vacío = servido en la raíz.
BASE="${SITE_BASE:-}"

construir() {
  local idioma="$1" destino="$2" sufijo="${3:-}"
  echo "── Construyendo ($idioma) ────────────────────────────────"
  rm -rf .next out
  NEXT_EXPORT=1 NEXT_PUBLIC_LOCALE="$idioma" NEXT_BASE_PATH="${BASE}${sufijo}" npx next build
  rm -rf "$destino"
  mv out "$destino"
}

construir es out-es
construir ca out-ca /ca

# 2. Montaje: el catalán va dentro de la carpeta /ca del castellano.
#    El build catalán ya apunta a /ca/... en sus enlaces y assets, así
#    que basta moverlo de sitio tal cual.
echo "── Montando la salida ───────────────────────────────────"
rm -rf "$SALIDA"
mkdir -p "$SALIDA"
cp -r out-es/. "$SALIDA/"
rm -rf "$SALIDA/ca"
cp -r out-ca "$SALIDA/ca"

# El robots.txt y el sitemap.xml válidos son los de la raíz: el sitemap
# ya lista las dos versiones de cada página. Las copias del build
# catalán sobran y solo confundirían a los rastreadores.
rm -f "$SALIDA/ca/robots.txt" "$SALIDA/ca/sitemap.xml"

paginas=$(find "$SALIDA" -name index.html | wc -l)
echo "Listo: $SALIDA ($paginas páginas, dos idiomas)"
