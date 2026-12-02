"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { appointmentHref } from "@/content/navigation";
import { placeholders, site, telHref, waHref } from "@/content/site";
import { ui } from "@/content/ui";
import { duration, easeCalm } from "@/lib/motion";
import { Arrow } from "@/components/ui/Arrow";

/**
 * Acciones fijas en móvil.
 * ------------------------------------------------------------------
 * Aparecen tras el primer viewport para no competir con el hero. Son
 * la vía de conversión principal en teléfono: pedir cita y WhatsApp,
 * que es el canal que el centro ya utiliza.
 *
 * TODO(DATOS REALES): mientras no haya teléfono y WhatsApp reales en
 * src/content/site.ts, los accesos directos se muestran desactivados
 * con su placeholder, para que se vea que faltan.
 * ------------------------------------------------------------------
 */
export function StickyActions() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 700));

  // En la propia página de contacto el formulario ya es la acción.
  if (pathname === appointmentHref) return null;

  return (
    <motion.div
      initial={false}
      animate={{ y: visible ? 0 : 120, opacity: visible ? 1 : 0 }}
      transition={{ duration: duration.base, ease: easeCalm }}
      aria-hidden={!visible}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/92 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-stretch divide-x divide-line">
        <Link
          href={appointmentHref}
          tabIndex={visible ? undefined : -1}
          className="group flex flex-1 items-center justify-center gap-2.5 py-4 font-sans text-small font-medium text-ink"
        >
          Pedir cita
          <Arrow className="transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
        </Link>

        {waHref ? (
          <a
            href={waHref}
            rel="noopener"
            tabIndex={visible ? undefined : -1}
            className="flex items-center justify-center px-6 py-4 font-sans text-small text-ink-soft"
          >
            WhatsApp
          </a>
        ) : (
          <span className="flex items-center justify-center px-6 py-4 font-sans text-micro text-muted">
            <span data-pending="true">{placeholders.whatsapp}</span>
          </span>
        )}

        {telHref ? (
          <a
            href={telHref}
            tabIndex={visible ? undefined : -1}
            className="flex items-center justify-center px-6 py-4 font-sans text-small text-ink-soft"
            aria-label={ui.call + " " + site.contact.phone}
          >
            Llamar
          </a>
        ) : null}
      </div>
    </motion.div>
  );
}
