"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { appointmentHref } from "@/content/navigation";
import { site, telHref } from "@/content/site";
import { ui } from "@/content/ui";
import { duration, easeCalm } from "@/lib/motion";
import { Arrow } from "@/components/ui/Arrow";

/**
 * Acciones fijas en móvil.
 * ------------------------------------------------------------------
 * Aparecen tras el primer viewport para no competir con el hero. Son
 * la vía de conversión principal en teléfono.
 *
 * WhatsApp NO está aquí: tiene su propio botón flotante (WhatsAppFab).
 * Tenerlo en los dos sitios saturaba una pantalla de 390 px con dos
 * accesos al mismo canal a cinco centímetros uno del otro.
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
          {ui.bookAppointment}
          <Arrow className="transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
        </Link>

        {telHref ? (
          <a
            href={telHref}
            tabIndex={visible ? undefined : -1}
            className="flex items-center justify-center px-6 py-4 font-sans text-small text-ink-soft"
            aria-label={ui.call + " " + site.contact.phone}
          >
            {ui.callShort}
          </a>
        ) : null}
      </div>
    </motion.div>
  );
}
