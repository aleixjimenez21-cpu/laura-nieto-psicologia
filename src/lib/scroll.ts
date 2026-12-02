/**
 * Desplazamiento controlado hasta un elemento.
 * ------------------------------------------------------------------
 * No se usa `scrollIntoView({ behavior: "smooth" })` a propósito.
 * Comprobado en Chrome: en saltos largos —del principio de la Home al
 * último acto, unos 13.000 px— el desplazamiento nativo se detiene a
 * medio camino y se queda ahí. Lo interrumpen los propios revelados
 * por scroll que va atravesando.
 *
 * Aquí el recorrido se anima a mano, fotograma a fotograma, con una
 * duración ACOTADA: da igual que el salto sea de 500 px o de 13.000,
 * nunca pasa de un segundo escaso. Un desplazamiento proporcional a la
 * distancia, en una página larga, se hace eterno.
 *
 * Cada fotograma fija la posición con `behavior: "instant"` porque la
 * hoja de estilos declara `scroll-behavior: smooth` en <html>: sin eso,
 * el navegador intentaría animar cada paso de nuestra animación.
 * ------------------------------------------------------------------
 */
/**
 * Salida suave de la misma familia que `easeCalm`: arranca decidido y
 * se posa muy despacio al final.
 */
const ease = (t: number) => 1 - Math.pow(1 - t, 4);

export function scrollToElement(id: string, options?: { reduced?: boolean | null }) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  scrollToY(Math.round(el.getBoundingClientRect().top + window.scrollY), options);
}

export function scrollToY(target: number, options?: { reduced?: boolean | null }) {
  if (typeof window === "undefined") return;

  if (options?.reduced) {
    window.scrollTo({ top: target, behavior: "instant" });
    return;
  }

  const start = window.scrollY;
  const delta = target - start;
  if (Math.abs(delta) < 2) return;

  // Entre 420 ms y 900 ms: lo justo para que se entienda el movimiento
  // sin que el usuario espere.
  const ms = Math.min(900, Math.max(420, Math.abs(delta) * 0.28));
  const t0 = performance.now();

  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / ms);
    window.scrollTo({ top: start + delta * ease(t), behavior: "instant" });
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
