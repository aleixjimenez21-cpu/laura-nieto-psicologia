"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { photos } from "@/content/photos";
import { welcome } from "@/content/team";
import { ui } from "@/content/ui";
import { duration, easeCalm, inView } from "@/lib/motion";
import { Act } from "@/components/ui/Act";
import { Cinema } from "@/components/ui/Cinema";
import { Container } from "@/components/ui/Container";

const sentences = ui.pauseSentences;

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

/**
 * ACTO II — La pausa.
 * ------------------------------------------------------------------
 * Primer corte a oscuro. Ocupa la pantalla completa y no ofrece nada
 * que hacer: es, literalmente, un silencio dentro del recorrido. El
 * texto se enciende palabra a palabra al ritmo del scroll, como quien
 * lee despacio.
 *
 * La fotografía del centro queda muy al fondo, en penumbra, para que
 * el oscuro no sea un rectángulo negro sino un espacio real.
 * ------------------------------------------------------------------
 */
export function Pause() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });

  const words = sentences.flatMap((s, si) => s.split(" ").map((w) => ({ w, si })));
  const total = words.length;

  return (
    <Act tone="night" cinematic ariaLabel={ui.pauseLabel} className="overflow-hidden">
      {/* Plano de fondo en penumbra. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Cinema
          photo={photos.panoramica}
          ratio="cinema"
          sizes="100vw"
          reveal="view"
          revealStyle="curtain"
          treatment="vignette"
          dim="strong"
          parallax={60}
          className="h-full w-full"
        />
        {/* Segunda capa: lleva la fotografía a penumbra real, de modo que
            el oscuro sea un espacio reconocible y no un rectángulo negro. */}
        <div className="absolute inset-0 bg-night/55" />
      </div>

      <Container className="flex min-h-[100svh] flex-col justify-center py-28 md:py-36">
        <div ref={ref}>
          <p className="max-w-[20rem] font-serif text-title font-[330] sm:max-w-[30rem] md:max-w-[44rem] lg:max-w-[56rem] xl:max-w-[62rem]">
            {words.map(({ w, si }, i) => {
              const start = i / total;
              const end = start + 1.8 / total;
              const breakBefore = si === 1 && words[i - 1]?.si === 0;
              return (
                <span key={w + i}>
                  {breakBefore && <br className="hidden md:block" />}
                  {reduce ? (
                    <span className="inline-block">{w}</span>
                  ) : (
                    <Word
                      word={w}
                      progress={scrollYProgress}
                      range={[start * 0.92, Math.min(end * 0.92, 1)]}
                    />
                  )}
                  {i < total - 1 && " "}
                </span>
              );
            })}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: duration.slow, ease: easeCalm, delay: 0.3 }}
          className="mt-14 flex items-center gap-5 md:mt-20"
        >
          <span aria-hidden="true" className="h-px w-12 bg-brand-light/70" />
          <p className="font-serif text-heading italic text-brand-light">{ui.pauseClose}</p>
        </motion.div>

        {/* Texto de bienvenida del centro, en voz baja. */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={inView}
          transition={{ duration: duration.slower, ease: easeCalm, delay: 0.5 }}
          className="mt-16 max-w-[52ch] space-y-4 border-t border-night-line pt-8 text-small text-night-muted md:mt-24 lg:max-w-[58ch]"
        >
          {welcome.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </motion.div>
      </Container>
    </Act>
  );
}
