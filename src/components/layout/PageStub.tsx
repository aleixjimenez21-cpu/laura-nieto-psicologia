import { appointmentHref } from "@/content/navigation";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { CtaLink } from "@/components/ui/CtaLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";

/**
 * Página provisional: mantiene la arquitectura de rutas y evita enlaces
 * rotos hasta que se diseñe cada página con el mismo design system.
 */
export function PageStub({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <section className="flex min-h-[80svh] items-center pb-24 pt-40">
      <Container grid>
        <div className="col-span-full md:col-span-6 lg:col-span-8 lg:col-start-2">
          <SectionLabel>{label}</SectionLabel>
          <h1 className="mt-6 font-serif text-title font-[340]">{title}</h1>
          {intro && <p className="mt-6 max-w-[48ch] text-lead text-ink-soft">{intro}</p>}
          <p className="mt-6 font-sans text-micro text-muted">{ui.inPreparation}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
            <CtaLink href={appointmentHref}>{ui.bookAppointment}</CtaLink>
            <TextLink href="/" arrow>{ui.backToHome}</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
