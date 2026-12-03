import { appointmentHref, questionHref } from "@/content/navigation";
import { photos } from "@/content/photos";
import { Act } from "@/components/ui/Act";
import { Cinema } from "@/components/ui/Cinema";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { CtaLink } from "@/components/ui/CtaLink";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";

/**
 * ACTO VI — El cierre.
 * ------------------------------------------------------------------
 * Último corte a oscuro. La petición de cita llega después de un
 * respiro, no empujando: mucho aire, una sola acción protagonista y
 * ninguna promesa de resultados.
 * ------------------------------------------------------------------
 */
export function Closing() {
  return (
    <Act tone="night" cinematic ariaLabelledby="closing-title" className="overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Cinema
          photo={photos.salaEspera}
          ratio="cinema"
          sizes="100vw"
          treatment="vignette"
          dim="strong"
          parallax={50}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-night/65" />
      </div>

      <Container className="flex min-h-[86svh] flex-col items-center justify-center py-28 text-center md:py-36">
        <span aria-hidden="true" className="relative mb-14 grid size-16 place-items-center md:mb-20">
          <span className="breathe absolute inset-0 rounded-full border border-brand-light/60" />
          <span className="size-1.5 rounded-full bg-brand-light" />
        </span>

        <LineReveal
          id="closing-title"
          lines={ui.closingTitle}
          className="font-serif text-title font-[330]"
        />
        <Reveal as="p" delay={0.25} className="mt-8 max-w-[46ch] text-lead text-night-muted">
          Si estás pensando en comenzar un proceso de terapia o simplemente quieres resolver alguna
          duda, puedes dar el primer paso cuando te sientas preparado/a.
        </Reveal>
        <Reveal delay={0.4} className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-10">
          <CtaLink href={appointmentHref} tone="night">
            {ui.bookAppointment}
          </CtaLink>
          <TextLink href={questionHref} className="text-body text-night-muted">
            {ui.solveDoubt}
          </TextLink>
        </Reveal>
      </Container>
    </Act>
  );
}
