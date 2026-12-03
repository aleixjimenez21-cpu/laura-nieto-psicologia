import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

type Props = {
  label?: string;
  /** Titular, una entrada del array por línea. */
  headline: string[];
  intro?: string;
  trail: Crumb[];
  /** Columna lateral: datos, enlaces relacionados o metadatos. */
  aside?: ReactNode;
  children?: ReactNode;
};

/**
 * Cabecera de las páginas interiores.
 * Mantiene la misma voz que la Home (label, titular serif, mucho aire)
 * pero sin repetir el gesto cinematográfico del hero, que pertenece
 * solo a la portada.
 */
export function PageHero({ label, headline, intro, trail, aside, children }: Props) {
  return (
    <header className="pb-14 pt-28 md:pb-20 md:pt-36 lg:pt-44">
      <Container grid>
        <div className="col-span-full lg:col-span-7">
          <Breadcrumbs trail={trail} />
          {label && <SectionLabel className="mt-7">{label}</SectionLabel>}
          <LineReveal
            as="h1"
            trigger="mount"
            lines={headline}
            className="mt-5 font-serif text-title font-[335]"
          />
          {intro && (
            <Reveal as="p" delay={0.2} className="mt-7 max-w-[46ch] text-lead text-ink-soft">
              {intro}
            </Reveal>
          )}
          {children}
        </div>
        {aside && (
          <Reveal delay={0.3} className="col-span-full mt-10 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end">
            {aside}
          </Reveal>
        )}
      </Container>
    </header>
  );
}
