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

construir() {
  local idioma="$1" destino="$2"
  echo "── Construyendo ($idioma) ────────────────────────────────"
  rm -rf .next out
  NEXT_EXPORT=1 NEXT_PUBLIC_LOCALE="$idioma" npx next build
  rm -rf "$destino"
  mv out "$destino"
}

construir es out-es
construir ca out-ca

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
