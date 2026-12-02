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
 * ------------------------------------------------------------------
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative pt-20 lg:pt-24">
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
          className="h-[46svh] min-h-[300px] md:h-auto"
        >
          <Container className="flex h-full items-end pb-7 md:pb-10 lg:pb-14">
            {/* Titular principal del centro, montado sobre el plano. */}
            <h1
              id="hero-title"
              className="max-w-[13ch] pr-4 font-serif text-[clamp(2.125rem,0.9rem+4.9vw,5.75rem)] leading-[0.98] tracking-[-0.03em] font-[330] text-night-paper md:max-w-[15ch]"
            >
              <HeadlineLine index={0}>{ui.heroHeadline[0]}</HeadlineLine>{" "}
              <HeadlineLine index={1}>{ui.heroHeadline[1]}</HeadlineLine>
            </h1>
          </Container>
        </Cinema>
      </div>

      {/* Bajo el plano, sobre papel: el mensaje y las acciones. */}
      <Container grid className="pb-12 pt-10 md:pt-12 lg:pb-16 lg:pt-14">
        <motion.p
          {...appear(heroTimeline.text)}
          className="col-span-full max-w-[22ch] font-serif text-heading font-[340] md:col-span-5 lg:col-span-5"
        >
          {ui.heroLead}
        </motion.p>

        <div className="col-span-full mt-8 md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-7 lg:mt-0 lg:self-end">
          <motion.p {...appear(heroTimeline.text + 0.1)} className="max-w-[42ch] text-body text-ink-soft">
            {ui.heroBody}
          </motion.p>
          <motion.div
            {...appear(heroTimeline.ctas)}
            className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            <CtaLink href={appointmentHref}>{ui.bookAppointment}</CtaLink>
            <TextLink href={routes.equipo} className="text-body text-ink-soft">
              {ui.knowCentre}
            </TextLink>
          </motion.div>
        </div>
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
              <span className="breathe absolute inset-0 rounded-full bg-sage/35" />
              <span className="size-1.5 rounded-full bg-sage-deep" />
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
