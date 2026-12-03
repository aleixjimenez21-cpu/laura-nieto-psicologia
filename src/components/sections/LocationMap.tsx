"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { useConsent } from "@/lib/consent";

/**
 * Mapa de ubicación.
 * ------------------------------------------------------------------
 * El mapa NO se carga solo: primero se ve un marco con la dirección y
 * un botón. Hasta que no se pulsa, el navegador no contacta con Google
 * ni deja cookies suyas.
 *
 * No es un capricho: incrustar Google Maps directamente transfiere la
 * IP del visitante a Google antes de que haya consentido nada, y en un
 * centro de psicología el simple hecho de visitar la web ya es un dato
 * delicado. Este patrón —cargar bajo demanda— es el que permite tener
 * mapa sin pedir consentimiento previo de terceros.
 *
 * Si la persona ya ha dicho que sí en el aviso de contenido externo,
 * el mapa aparece directamente y se ahorra el clic.
 *
 * Por el mismo motivo se usa el dominio sin cookies de Google
 * (maps.google.com con output=embed) y no hace falta clave de API.
 * ------------------------------------------------------------------
 */
export function LocationMap() {
  const [clicked, setClicked] = useState(false);
  const consented = useConsent("mapas");
  const loaded = clicked || consented;

  const address = site.contact.address;
  if (!address) return null;

  const query = [address, site.contact.postalCode, site.contact.city, site.contact.region]
    .filter(Boolean)
    .join(", ");
  const embed = "https://www.google.com/maps?output=embed&z=16&q=" + encodeURIComponent(query);

  return (
    <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden border border-line bg-shell md:aspect-[2/1]">
      {loaded ? (
        <iframe
          title={ui.map.title}
          src={embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center px-6 text-center">
          {/* Retícula tenue: insinúa un plano sin cargar nada. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div className="relative">
            <p className="font-serif text-[1.375rem] leading-tight">{address}</p>
            <p className="mt-1 font-sans text-small text-muted">
              {site.contact.postalCode} {site.contact.city}
              {site.contact.region ? " · " + site.contact.region : ""}
            </p>
            <button
              type="button"
              onClick={() => setClicked(true)}
              className="link-rule mt-6 font-sans text-small"
            >
              {ui.map.load}
            </button>
            <p className="mx-auto mt-3 max-w-[34ch] font-sans text-micro text-muted">
              {ui.map.notice}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
