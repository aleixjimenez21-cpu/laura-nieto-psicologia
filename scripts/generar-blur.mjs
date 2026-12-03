/**
 * Regenera src/content/image-data.json.
 * ------------------------------------------------------------------
 * Recorre /public/images (subcarpetas incluidas), lee el tamaño real
 * de cada imagen y genera un placeholder diminuto en base64 para que
 * no haya salto al cargar. La clave es la ruta relativa a /images, así
 * que las portadas quedan como "portadas/nombre.jpg".
 *
 *   node scripts/generar-blur.mjs
 * ------------------------------------------------------------------
 */
import { readdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import sharp from "sharp";

const RAIZ = new URL("../public/images/", import.meta.url).pathname;
const SALIDA = new URL("../src/content/image-data.json", import.meta.url).pathname;
const EXTENSIONES = /\.(jpe?g|png|webp|avif)$/i;

async function* recorrer(dir) {
  for (const entrada of await readdir(dir, { withFileTypes: true })) {
    const ruta = join(dir, entrada.name);
    if (entrada.isDirectory()) yield* recorrer(ruta);
    else if (EXTENSIONES.test(entrada.name)) yield ruta;
  }
}

const datos = {};
for await (const ruta of recorrer(RAIZ)) {
  const clave = relative(RAIZ, ruta).split("\\").join("/");
  const img = sharp(ruta);
  const { width, height, format } = await img.metadata();
  const mini = await img
    .clone()
    .resize(20, null, { fit: "inside" })
    .toFormat(format === "png" ? "png" : "jpeg", { quality: 55 })
    .toBuffer();
  datos[clave] = {
    w: width,
    h: height,
    blur: `data:image/${format === "png" ? "png" : "jpeg"};base64,${mini.toString("base64")}`,
  };
  console.log(clave, `${width}×${height}`);
}

const ordenado = Object.fromEntries(Object.keys(datos).sort().map((k) => [k, datos[k]]));
await writeFile(SALIDA, JSON.stringify(ordenado, null, 2) + "\n");
console.log(`\n${Object.keys(ordenado).length} imágenes en image-data.json`);
