"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import type { Chapter } from "@/content/chapters";
import { ui } from "@/content/ui";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import { duration, easeCalm } from "@/lib/motion";
import { scrollToElement } from "@/lib/scroll";

/**
 * Índice de actos: la pieza que hace que el scroll se lea.
 * ------------------------------------------------------------------
 * La Home está construida en actos (ver el comentario de app/page.tsx).
 * Esa estructura existía pero no se veía: había que deducirla. Este
 * raíl la pone delante, en el margen izquierdo, como el lomo de un
 * guion.
 *
 * Qué hace, y por qué así:
 *
 * · Una línea vertical de un píxel que se RELLENA según el avance de
 *   lectura. Es la barra de progreso de toda la vida, pero puesta de
 *   lado y sin cromo: informa sin hacer ruido.
 * · Un punto por acto. Solo el acto actual muestra su nombre; los
 *   demás son un punto de 3 px. Enseñar los seis nombres a la vez
 *   convertiría el margen en un segundo menú, y ya hay uno arriba.
 * · Se invierte sobre los actos oscuros, para no desaparecer.
 * · Es navegable de verdad: cada punto es un botón que lleva a su acto,
 *   con su nombre como texto accesible. Un adorno que parece navegable
 *   y no lo es resulta peor que no tenerlo.
 *
 * Solo a partir de 1280 px: por debajo no hay margen donde ponerlo. En
 * móvil el recorrido ya se entiende, porque los cortes a oscuro ocupan
 * la pantalla entera.
 *
 * El nombre del acto en curso solo se muestra fijo a partir de 1620 px.
 * El contenido vive en un contenedor de 1440 px con 64 px de aire, así
 * que por debajo de esa anchura NO hay hueco libre y el nombre se
 * escribiría encima del texto. Entre 1280 y 1620 px quedan los puntos
 * —que con el relleno ya dicen por dónde se va— y el nombre aparece al
 * pasar por encima, flotando, sin empujar nada.
 *
 * Se monta únicamente en la Home: en un artículo no hay actos que
 * indexar, y un raíl vacío sería ruido.
 *
 * Con `prefers-reduced-motion` el relleno deja de suavizarse y pasa a
 * seguir el scroll en seco, sin muelle.
 * ------------------------------------------------------------------
 */
export function ChapterRail({ chapters }: { chapters: Chapter[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  /** ¿Hay un fondo oscuro justo detrás del raíl ahora mismo? */
  const [onDark, setOnDark] = useState(false);
  const reduced = useReducedMotion();
  /** ¿Hay margen de sobra para escribir el nombre del acto? */
  const roomForNames = useMediaQuery("(min-width: 1620px)");

  const { scrollY, scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, {
    stiffness: reduced ? 1000 : 90,
    damping: reduced ? 100 : 26,
    restDelta: 0.001,
  });

  // El raíl aparece cuando se ha dejado atrás el plano de apertura.
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 560));

  useEffect(() => {
    // Acto actual = el último cuyo inicio ya ha pasado la mitad de la
    // pantalla. Más estable que un IntersectionObserver por acto: con
    // actos de alturas muy distintas, varios se cruzan a la vez.
    const onScroll = () => {
      const middle = window.innerHeight / 2;
      let current = 0;
      chapters.forEach((c, i) => {
        const top = document.getElementById(c.id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= middle) current = i;
      });
      setActiveIndex(current);

      // Un acto claro puede contener un apartado oscuro (las preguntas).
      // Sin esto el raíl se volvería invisible justo ahí, así que mira
      // qué hay detrás de verdad y no solo el tono declarado del acto.
      let dark = false;
      document.querySelectorAll<HTMLElement>("[data-tone='night']").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= middle && r.bottom >= middle) dark = true;
      });
      setOnDark(dark);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [chapters]);

  const active = chapters[activeIndex];
  const night = onDark || active?.tone === "night";

  return (
    <motion.nav
      aria-label={ui.chapterIndex}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : -8 }}
      transition={{ duration: duration.base, ease: easeCalm }}
      className="pointer-events-none fixed left-7 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
    >
      <div className="relative flex items-stretch gap-4">
        {/* Raíl: traza completa + relleno según avance de lectura. */}
        <div
          aria-hidden="true"
          className={cn(
            "relative w-px shrink-0 transition-colors duration-700 ease-[var(--ease-calm)]",
            night ? "bg-night-paper/20" : "bg-line",
          )}
          style={{ height: "clamp(13rem, 34vh, 20rem)" }}
        >
          <motion.span
            className={cn(
              "absolute inset-x-0 top-0 block origin-top transition-colors duration-700 ease-[var(--ease-calm)]",
              night ? "bg-night-paper/70" : "bg-brand-deep",
            )}
            style={{ height: "100%", scaleY: fill }}
          />
        </div>

        {/* Un punto por acto, repartidos a lo alto del raíl. */}
        <ul className="flex flex-col justify-between py-px" onMouseLeave={() => setHovered(null)}>
          {chapters.map((c, i) => {
            const isActive = i === activeIndex;
            return (
              <li key={c.id} className="flex items-center">
                <button
                  type="button"
                  tabIndex={visible ? undefined : -1}
                  onClick={() => scrollToElement(c.id, { reduced })}
                  onMouseEnter={() => setHovered(c.id)}
                  onFocus={() => setHovered(c.id)}
                  onBlur={() => setHovered(null)}
                  className="pointer-events-auto group relative flex items-center py-1.5 pr-3 text-left"
                >
                  <span className="sr-only">{c.numeral + ". " + c.name}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block size-[3px] rounded-full transition-all duration-700 ease-[var(--ease-calm)]",
                      isActive
                        ? night
                          ? "scale-[1.7] bg-accent-light"
                          : "scale-[1.7] bg-accent"
                        : night
                          ? "bg-night-paper/35 group-hover:bg-night-paper/70"
                          : "bg-ink/25 group-hover:bg-ink/60",
                    )}
                  />
                  {/* El nombre va en posición absoluta para que su
                      anchura no empuje nada: el raíl mide siempre lo
                      mismo, quepa o no quepa el texto. */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute left-5 whitespace-nowrap rounded-sm px-1.5 py-0.5 font-sans text-micro transition-all duration-700 ease-[var(--ease-calm)]",
                      night ? "text-night-paper/80" : "text-muted",
                      // Fondo solo cuando flota sobre el contenido, para
                      // que se lea sin tapar de más.
                      !roomForNames && (night ? "bg-night/85" : "bg-paper/85"),
                      (roomForNames && isActive) || hovered === c.id
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-1 opacity-0",
                    )}
                  >
                    {c.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.nav>
  );
}
