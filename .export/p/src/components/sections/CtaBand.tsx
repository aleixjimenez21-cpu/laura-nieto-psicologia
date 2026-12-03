import { appointmentHref, questionHref } from "@/content/navigation";
import { placeholders, site, waHref } from "@/content/site";
import { Act } from "@/components/ui/Act";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { CtaLink } from "@/components/ui/CtaLink";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/TextLink";

/**
 * Cierre de las páginas interiores.
 * Mismo tono que el cierre de la Home (oscuro, sin marketing agresivo)
 * pero más compacto, para no competir con el contenido de la página.
 */
export function CtaBand({
  title = ui.ctaTitle,
  text = ui.ctaText,
}: {
  title?: string[];
  text?: string;
}) {
  return (
    <Act tone="night" cinematic className="py-20 md:py-28">
      <Container grid>
        <div className="col-span-full lg:col-span-6">
          <LineReveal lines={title} className="font-serif text-heading font-[330]" />
          <Reveal as="p" delay={0.15} className="mt-5 max-w-[42ch] text-body text-night-muted">
            {text}
          </Reveal>
        </div>
        <Reveal
          delay={0.25}
          className="col-span-full mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:justify-end lg:self-end"
        >
          <CtaLink href={appointmentHref} tone="night">
            {ui.bookAppointment}
          </CtaLink>
          {waHref ? (
            <a
              href={waHref}
              rel="noopener"
              className="group inline-flex min-h-11 items-center font-sans text-body text-night-muted"
            >
              <span className="link-rule">WhatsApp</span>
            </a>
          ) : (
            /* TODO(DATOS REALES): WhatsApp en src/content/site.ts */
            <span className="font-sans text-small text-night-muted">
              <span data-pending="true">{placeholders.whatsapp}</span>
            </span>
          )}
          <TextLink href={questionHref} className="text-body text-night-muted">
            {ui.solveDoubt}
          </TextLink>
        </Reveal>
      </Container>
      <span className="sr-only">{site.professional.name}</span>
    </Act>
  );
}
