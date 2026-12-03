"use client";

import { motion } from "framer-motion";
import { appointmentHref, routes } from "@/content/navigation";
import { photos } from "@/content/photos";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { distance, duration, easeCalm, easeCurtain, heroTimeline } from "@/lib/motion";
import { Cinema } from "@/components/ui/Cinema";
import { Container } from "@/components/ui/Container";
import { CtaLink } from "@/components/ui/CtaLink";
import { TextLink } from "@/components/ui/TextLink";

/** Línea del titular, revelada desde una máscara al cargar la página. */
function HeadlineLine({ children, index }: { children: string; index: number }) {
  return (
    <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <motion.span
        className="block will-change-transform"
        initial={{ y: "108%" }}
        animate={{ y: "0%" }}
        transition={{
          duration: 1.5,
          ease: easeCurtain,
          delay: heroTimeline.headline + index * heroTimeline.headlineStagger,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const appear = (delay: number) => ({
  initial: { opacity: 0, y: distance.sm },
  animate: { opacity: 1, y: 0 },
  transition: { duration: duration.slow, ease: easeCalm, delay },
});

/**
 * ACTO I — El plano de apertura.
 * ------------------------------------------------------------------
 * La fotografía del centro ocupa el primer plano a sangre y se abre
 * como un telón. El titular entra después, montado sobre la imagen:
 * lo primero que ve la persona es el espacio real, no un bloque de
 * texto sobre un fondo vacío.
 *
 * La composición es deliberadamente ASIMÉTRICA y se solapa: el titular
 * se queda abajo a la izquierda, dentro del plano, y el bloque de texto
 * entra como un panel de papel que MUERDE la esquina inferior derecha
 * de la fotografía. Ese solape es lo que da profundidad; dos bloques
 * apilados y alineados, por muy limpios que sean, se leen como
 * plantilla.
 *
 * Al solaparse, el panel tapa parte del plano, así que la imagen es más
 * alta de lo que parece: lo que se ve de ella sigue siendo un
 * cinemascope completo.
 * ------------------------------------------------------------------
 */
export function Hero() {
  return (
    // overflow-hidden: el panel de papel se prolonga hasta el borde
    // derecho de la pantalla con un pseudoelemento ancho, y aquí se
    // recorta. Sin esto aparecería scroll horizontal.
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-20 lg:pt-24">
      {/* Plano a sangre: rompe el contenedor de lado a lado. */}
      <div className="full-bleed">
        <Cinema
          photo={photos.salaEspera}
          ratio="cinema"
          mobileRatio="classic"
          sizes="100vw"
          priority
          reveal="mount"
          revealDelay={heroTimeline.image}
          treatment="vignette"
          scrim
          parallax={40}
          className="h-[52svh] min-h-[320px] md:h-[64svh] lg:h-[72svh]"
        >
          {/* Degradado propio, además del `scrim` de Cinema: el titular
              es ahora mucho mayor y sus últimas líneas caen sobre la
              zona clara de la madera, donde se perdía el contraste. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-night/85 via-night/45 to-transparent"
          />
          <Container className="relative flex h-full items-end pb-16 md:pb-24 lg:pb-32">
            {/* Titular principal del centro, montado sobre el plano. */}
            <h1
              id="hero-title"
              className="max-w-[12ch] pr-4 font-serif text-[clamp(2.25rem,0.8rem+5.6vw,7rem)] leading-[0.94] tracking-[-0.035em] font-[320] text-night-paper md:max-w-[13ch]"
            >
              <HeadlineLine index={0}>{ui.heroHeadline[0]}</HeadlineLine>{" "}
              <HeadlineLine index={1}>{ui.heroHeadline[1]}</HeadlineLine>
            </h1>
          </Container>
        </Cinema>
      </div>

      {/* Panel de papel que muerde la esquina de la fotografía. */}
      <Container grid className="relative z-10 pb-12 lg:pb-16">
        <motion.div
          {...appear(heroTimeline.text)}
          // El solape solo a partir de tablet. En vertical el panel
          // ocupa todo el ancho, así que montarlo sobre la fotografía no
          // muerde ninguna esquina: deja un escalón blanco y una franja
          // de foto suelta al lado. Ahí el plano termina limpio y el
          // texto empieza debajo.
          className="relative col-span-full bg-paper pt-10 md:col-span-7 md:col-start-6 md:-mt-20 md:pl-10 md:pt-12 md:after:absolute md:after:inset-y-0 md:after:left-full md:after:w-[50vw] md:after:bg-paper md:after:content-[''] lg:-mt-28 lg:pl-14 lg:pt-16"
        >
          {/* Filete corto como marca de entrada del panel. */}
          <span aria-hidden="true" className="mb-6 block h-px w-14 bg-brand md:mb-7 lg:mb-9" />
          <p className="max-w-[20ch] font-serif text-[clamp(1.5rem,0.9rem+1.9vw,2.6rem)] leading-[1.1] tracking-[-0.02em] font-[340]">
            {ui.heroLead}
          </p>
          <motion.p
            {...appear(heroTimeline.text + 0.1)}
            className="mt-7 max-w-[42ch] text-body text-ink-soft"
          >
            {ui.heroBody}
          </motion.p>
          <motion.div
            {...appear(heroTimeline.ctas)}
            className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            <CtaLink href={appointmentHref}>{ui.bookAppointment}</CtaLink>
            <TextLink href={routes.equipo} className="text-body text-ink-soft">
              {ui.knowCentre}
            </TextLink>
          </motion.div>
        </motion.div>
      </Container>

      {/* Pie del acto: modalidad y firma profesional. */}
      <Container>
        <motion.div
          aria-hidden="true"
          className="h-px origin-left bg-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.6, ease: easeCalm, delay: heroTimeline.meta - 0.3 }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: duration.slow, ease: easeCalm, delay: heroTimeline.meta }}
          className="flex items-center justify-between gap-6 py-4 font-sans text-micro text-muted lg:py-5"
        >
          <p className="flex items-center gap-3">
            <span aria-hidden="true" className="relative grid size-3 place-items-center">
              <span className="breathe absolute inset-0 rounded-full bg-accent/25" />
              <span className="size-1.5 rounded-full bg-accent" />
            </span>
            {ui.heroModes}
          </p>
          {/* El concepto de la web, como firma discreta del acto. */}
          <p className="font-serif text-small italic text-muted">{ui.heroSignature}</p>
          <p className="hidden text-right lg:block">
            {site.professional.name}, {site.professional.role}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
