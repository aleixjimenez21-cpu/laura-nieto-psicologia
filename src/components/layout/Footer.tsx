import Link from "next/link";
import type { ReactNode } from "react";
import {
  appointmentHref,
  areaNav,
  legalNav,
  mainNav,
  routes,
  secondaryNav,
} from "@/content/navigation";
import { instagramHandle, instagramHref, placeholders, site } from "@/content/site";
import { Arrow } from "@/components/ui/Arrow";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Pending } from "@/components/ui/Pending";
import { ui } from "@/content/ui";
import { Brand } from "./Brand";
import { LanguageSwitch } from "./LanguageSwitch";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-micro text-muted">{title}</h2>
      <ul className="mt-4 space-y-1 text-small">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="link-quiet inline-block py-1.5 text-ink-soft transition-colors hover:text-ink">
        {children}
      </Link>
    </li>
  );
}

export function Footer() {
  const { phone, whatsapp, email, address } = site.contact;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-shell">
      <Container grid className="gap-y-12 pb-10 pt-16 md:pt-24">
        <div className="col-span-full md:col-span-8 lg:col-span-4">
          <Brand size="md" />
          <p className="mt-5 max-w-[34ch] text-small text-muted">{ui.footerTagline}</p>
          <Link
            href={appointmentHref}
            className="group mt-8 inline-flex min-h-11 items-center gap-3 font-serif text-lead"
          >
            <span className="link-rule">{ui.bookAppointment}</span>
            <Arrow className="transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="col-span-2 lg:col-span-2 lg:col-start-6">
          <Column title={ui.footerExplore}>
            {[...mainNav, ...secondaryNav].map((l) => (
              <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
            ))}
          </Column>
        </div>

        <div className="col-span-2 md:col-span-3 lg:col-span-2">
          <Column title={ui.footerServices}>
            {areaNav.map((l) => (
              <FooterLink key={l.href} href={l.href}>{l.label}</FooterLink>
            ))}
          </Column>
        </div>

        {/* TODO(DATOS REALES): rellenar en src/content/site.ts */}
        <div className="col-span-full md:col-span-3 lg:col-span-3">
          <Column title={ui.footerContact}>
            <li className="py-1.5 text-ink-soft">
              <Pending value={phone} placeholder={placeholders.phone}>
                {(v) => <a className="link-quiet" href={`tel:${v.replace(/\s/g, "")}`}>{v}</a>}
              </Pending>
            </li>
            <li className="py-1.5 text-ink-soft">
              <Pending value={whatsapp} placeholder={placeholders.whatsapp}>
                {(v) => <a className="link-quiet" href={`https://wa.me/${v}`} rel="noopener">WhatsApp</a>}
              </Pending>
            </li>
            {instagramHref && instagramHandle && (
              <li className="py-1.5 text-ink-soft">
                <a
                  className="link-quiet inline-flex items-center gap-2.5"
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon className="shrink-0 text-muted" />
                  {instagramHandle}
                </a>
              </li>
            )}
            <li className="break-words py-1.5 text-ink-soft">
              <Pending value={email} placeholder={placeholders.email}>
                {(v) => <a className="link-quiet" href={`mailto:${v}`}>{v}</a>}
              </Pending>
            </li>
            <li className="py-1.5 text-ink-soft">
              <address className="not-italic">
                <Pending value={address} placeholder={placeholders.address} />
                {address && (
                  <span className="block text-muted">
                    {site.contact.postalCode} {site.contact.city}
                  </span>
                )}
              </address>
            </li>
            {/* El horario también aquí: quien baja al pie suele estar
                comprobando si abren hoy, no leyendo la web. */}
            {site.contact.schedule && (
              <li className="py-1.5 text-muted">
                {site.contact.schedule.map((linea) => (
                  <span key={linea} className="block">
                    {linea}
                  </span>
                ))}
              </li>
            )}
          </Column>
        </div>

        <div className="col-span-full flex flex-col gap-6 border-t border-line pt-8 font-sans text-micro text-muted lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {site.brand}. {site.professional.name}, {site.professional.role}.{" "}
            {ui.collegiateNumber}{" "}
            <Pending value={site.professional.collegiateNumber} placeholder={placeholders.collegiate} />
          </p>
          <nav aria-label={ui.legalLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-quiet inline-block py-1 hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* Acceso directo a la decisión sobre el mapa: retirarla debe
              costar lo mismo que darla. */}
          <FooterLink href={routes.cookies}>{ui.consent.change}</FooterLink>
          {/* Un segundo acceso al idioma: quien baja hasta el pie suele
              estar buscando precisamente estos enlaces de servicio. */}
          <LanguageSwitch />
        </div>
      </Container>
    </footer>
  );
}
