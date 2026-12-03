/**
 * Ruta de un archivo de /public, con el prefijo del despliegue.
 * ------------------------------------------------------------------
 * `basePath` de Next prefija por sí solo los <Link> y los chunks, pero
 * NO el `src` de `next/image` cuando las imágenes van sin optimizar,
 * que es el caso del export estático: ahí la cadena se pasa tal cual.
 *
 * Eso sale bien mientras el sitio viva en la raíz de un dominio, y se
 * rompe en cuanto se sirve dentro de una subcarpeta: las imágenes
 * apuntan a /images/… de la raíz del dominio, donde no hay nada. Pasó
 * exactamente eso al publicarlo en GitHub Pages, que sirve el sitio en
 * /nombre-del-repositorio/.
 *
 * `NEXT_PUBLIC_BASE_PATH` lo define next.config a partir del mismo
 * valor que `basePath`, así que no hay dos sitios que mantener.
 * ------------------------------------------------------------------
 */
export const asset = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
