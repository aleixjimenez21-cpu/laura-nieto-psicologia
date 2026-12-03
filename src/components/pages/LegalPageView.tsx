import type { LegalDoc } from "@/content/legal";
import { legalIncomplete } from "@/content/legal";
import { legalNav, routes } from "@/content/navigation";
import { placeholders, site } from "@/content/site";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";
import { ConsentControls } from "@/components/layout/ConsentControls";

/**
 * Plantilla de las tres páginas legales.
 * ------------------------------------------------------------------
 * Medida de lectura estrecha y tipografía del resto del sitio: son
 * páginas que nadie quiere leer, así que al menos que no cueste.
 *
 * Mientras falten datos en `site.legal`, la página muestra un aviso
 * visible. Es deliberado que se vea: un aviso legal con huecos sin
 * rellenar publicado en el dominio definitivo es peor que no tenerlo,
 * y así nadie puede darlo por terminado sin darse cuenta.
 * ------------------------------------------------------------------
 */
export function LegalPageView({ doc, current }: { doc: LegalDoc; current: string }) {
  return (
    <section className="pb-28 pt-36 md:pt-44">
      <Container grid>
        <div className="col-span-full lg:col-span-7 lg:col-start-2">
          <SectionLabel>{ui.legalLabel}</SectionLabel>
          <h1 className="font-serif text-title font-[340]">{doc.title}</h1>

          <p className="mt-6 font-sans text-micro text-muted">
            {ui.legal.updated}{" "}
            {doc.updated ?? <span data-pending="true">{placeholders.date}</span>}
          </p>

          {legalIncomplete && (
            <div className="mt-8 border-l-2 border-brand-deep bg-brand-mist/50 px-5 py-4">
              <p className="font-sans text-small text-ink-soft">{ui.legal.draftNotice}</p>
            </div>
          )}

          <div className="mt-12">
            <Prose blocks={doc.body} />
          </div>

          {current === routes.cookies && <ConsentControls />}

          <nav aria-label={ui.legalLabel} className="mt-16 border-t border-line pt-6">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 font-sans text-small text-muted">
              {legalNav
                .filter((l) => l.href !== current)
                .map((l) => (
                  <li key={l.href}>
                    <TextLink href={l.href}>{l.label}</TextLink>
                  </li>
                ))}
              <li>
                <TextLink href={routes.contacto}>{ui.footerContact}</TextLink>
              </li>
            </ul>
            <p className="mt-6 font-sans text-micro text-muted">
              {site.professional.name} · {site.brand}
            </p>
          </nav>
        </div>
      </Container>
    </section>
  );
}
