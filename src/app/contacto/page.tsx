import type { Metadata } from "next";
import { Suspense } from "react";
import { routes } from "@/content/navigation";
import {
  instagramHandle,
  instagramHref,
  mailHref,
  placeholders,
  site,
  telHref,
  waHref,
} from "@/content/site";
import { ui } from "@/content/ui";
import { Container } from "@/components/ui/Container";
import { Pending } from "@/components/ui/Pending";
import { Reveal } from "@/components/ui/Reveal";
import { LocationMap } from "@/components/sections/LocationMap";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbNode, graph, organizationNode, pageMeta } from "@/lib/seo";

const DESCRIPTION = ui.pages.contact.description;

export const metadata: Metadata = pageMeta({
  title: ui.pages.contact.title + site.contact.city,
  description: DESCRIPTION,
  path: routes.contacto,
});

/** Cada vía de contacto: enlace real si el dato existe, placeholder si no. */
function Channel({
  label,
  value,
  href,
  placeholder,
}: {
  label: string;
  value: string | null;
  href: string | null;
  placeholder: string;
}) {
  return (
    <div className="border-b border-line py-4">
      <p className="font-sans text-micro text-muted">{label}</p>
      <p className="mt-1.5 font-serif text-lead">
        {href && value ? (
          <a href={href} rel="noopener" className="link-rule">
            {value}
          </a>
        ) : (
          /* TODO(DATOS REALES): dato en src/content/site.ts */
          <Pending value={value} placeholder={placeholder} />
        )}
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationNode(),
          breadcrumbNode([
            { name: ui.home, path: routes.home },
            { name: ui.footerContact, path: routes.contacto },
          ]),
        )}
      />

      <PageHero
        label={ui.footerContact}
        headline={ui.pages.contact.headline}
        intro={ui.pages.contact.intro}
        trail={[
          { name: ui.home, path: routes.home },
          { name: ui.footerContact, path: routes.contacto },
        ]}
      />

      <Container grid className="pb-24 md:pb-32">
        <div className="col-span-full md:col-span-7 lg:col-span-6 lg:col-start-2">
          <Suspense fallback={<p className="text-small text-muted">{ui.pages.contact.loadingForm}</p>}>
            <ContactForm />
          </Suspense>
        </div>

        <Reveal
          delay={0.1}
          className="col-span-full mt-16 md:col-span-4 md:col-start-9 lg:col-span-3 lg:col-start-9 lg:mt-0"
        >
          <div className="lg:sticky lg:top-32">
            <p className="font-sans text-micro text-muted">{ui.pages.contact.alsoWriteOrCall}</p>
            <div className="mt-4 border-t border-line">
              <Channel
                label={ui.form.phone}
                value={site.contact.phone}
                href={telHref}
                placeholder={placeholders.phone}
              />
              <Channel
                label={ui.form.whatsapp}
                value={site.contact.whatsapp ? ui.pages.contact.writeWhatsapp : null}
                href={waHref}
                placeholder={placeholders.whatsapp}
              />
              <Channel
                label={ui.form.email}
                value={site.contact.email}
                href={mailHref}
                placeholder={placeholders.email}
              />
              {instagramHref && instagramHandle && (
                <Channel
                  label="Instagram"
                  value={instagramHandle}
                  href={instagramHref}
                  placeholder={instagramHandle}
                />
              )}
              <div className="border-b border-line py-4">
                <p className="font-sans text-micro text-muted">{ui.pages.contact.inPersonOffice}</p>
                <address className="mt-1.5 font-serif text-lead not-italic">
                  <Pending value={site.contact.address} placeholder={placeholders.address} />
                  {site.contact.address && (
                    <span className="mt-1 block text-small text-muted">
                      {site.contact.postalCode} {site.contact.city} ({site.contact.region})
                    </span>
                  )}
                </address>
                {site.contact.mapsUrl && (
                  <a
                    href={site.contact.mapsUrl}
                    target="_blank"
                    rel="noopener"
                    className="link-rule mt-2 inline-block text-small"
                  >
                    {ui.map.directions}
                  </a>
                )}
              </div>
              <div className="py-4">
                <p className="font-sans text-micro text-muted">{ui.pages.contact.schedule}</p>
                {site.contact.schedule ? (
                  // Una línea por tramo: se localiza el día de un vistazo.
                  <ul className="mt-1.5 space-y-1">
                    {site.contact.schedule.map((linea) => (
                      <li key={linea} className="font-serif text-lead leading-snug">
                        {linea}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1.5 font-serif text-lead">
                    <Pending value={null} placeholder={placeholders.schedule} />
                  </p>
                )}
              </div>
            </div>

            {/* Mapa de ubicación. Se carga solo al pulsar: ver el
                comentario del componente. */}
            <LocationMap />

            <p className="mt-8 text-micro text-muted">
              {ui.pages.contact.sessionNote(site.session.durationMinutes)}
            </p>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
