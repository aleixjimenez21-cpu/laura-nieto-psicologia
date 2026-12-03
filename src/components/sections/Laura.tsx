import { routes } from "@/content/navigation";
import { photos } from "@/content/photos";
import { placeholders, site } from "@/content/site";
import { laura } from "@/content/team";
import { Cinema } from "@/components/ui/Cinema";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { CtaLink } from "@/components/ui/CtaLink";
import { LineReveal } from "@/components/ui/LineReveal";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * ACTO V — Quién te acompañará.
 * El retrato real entra por la izquierda a sangre y la cita ocupa el
 * lugar del titular: la sección se sostiene sobre la voz de Laura.
 */
export function Laura() {
  return (
    <section id="laura" aria-labelledby="laura-title" className="bg-brand-mist/45 py-24 md:py-36">
      <Container grid className="gap-y-0">
        <div className="col-span-full lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <SectionLabel index="05">{laura.label}</SectionLabel>
          <blockquote>
            <LineReveal
              as="p"
              lines={laura.quote}
              className="font-serif text-[clamp(2rem,1.1rem+2.9vw,3.75rem)] leading-[1.06] tracking-[-0.022em] font-[330]"
            />
          </blockquote>
        </div>

        <div className="col-span-3 mt-12 md:col-span-4 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-2">
          <Reveal y={0}>
            <Cinema
              photo={photos.laura}
              ratio="portrait"
              sizes="(min-width: 1024px) 38vw, 75vw"
              treatment="daylight"
              parallax={34}
              revealStyle="curtain"
            />
          </Reveal>
        </div>

        <div className="col-span-full mt-12 md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-7 lg:row-start-2 lg:mt-16">
          <Reveal>
            <h2 id="laura-title" className="font-serif text-lead">
              {site.professional.name}
            </h2>
            <p className="mt-1 font-sans text-small text-muted">{site.professional.role}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 space-y-5 text-body text-ink-soft">
            {laura.short.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <p className="font-sans text-micro text-muted">{ui.approachesLabel}</p>
            <ul className="mt-3 grid border-t border-line sm:grid-cols-2 sm:gap-x-6">
              {laura.approaches.map((a) => (
                <li key={a} className="border-b border-line py-3 text-small text-ink-soft">
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
            <CtaLink href={routes.equipo + "#laura"}>{ui.meetLaura}</CtaLink>
            {/* TODO(DATOS REALES): nº de colegiada en src/content/site.ts */}
            <p className="font-sans text-micro text-muted">
              {ui.collegiateNumber}{" "}
              <Pending value={site.professional.collegiateNumber} placeholder={placeholders.collegiate} />
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
