"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { routes } from "@/content/navigation";
import { ui } from "@/content/ui";
import { saveConsent, useConsentState } from "@/lib/consent";
import { duration, easeCalm } from "@/lib/motion";
import { TextLink } from "@/components/ui/TextLink";

/**
 * Aviso de contenido externo.
 * ------------------------------------------------------------------
 * Aparece una sola vez, hasta que se decide. Tres decisiones:
 *
 * 1. NO bloquea la web. No es un muro: se puede leer todo con el aviso
 *    delante. Un muro que obliga a aceptar para seguir no es
 *    consentimiento libre, y además espanta a quien llega buscando
 *    ayuda.
 * 2. "Aceptar" y "No, gracias" pesan lo mismo visualmente. Esconder el
 *    rechazo detrás de un enlace gris es justo lo que las autoridades
 *    de protección de datos llevan años sancionando.
 * 3. Dice la verdad: que no hay cookies y que lo único que se pregunta
 *    es si cargar el mapa. Ver el comentario de lib/consent.ts.
 *
 * Rechazar no rompe nada: el mapa se sigue pudiendo abrir a mano desde
 * Contacto. Por eso el texto habla de comodidad, no de permiso.
 * ------------------------------------------------------------------
 */
export function ConsentBanner() {
  const { ready, decided } = useConsentState();
  const ref = useRef<HTMLDivElement>(null);
  const visible = ready && !decided;

  // Al aparecer, se anuncia a los lectores de pantalla sin robar el
  // foco: quien esté leyendo no debe ser interrumpido a mitad de frase.
  useEffect(() => {
    if (visible) ref.current?.setAttribute("tabindex", "-1");
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={ref}
          role="region"
          aria-label={ui.consent.label}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: duration.base, ease: easeCalm }}
          // Por encima de la barra fija de móvil, y a la izquierda para
          // no pelearse con el botón flotante de WhatsApp.
          className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+4.75rem)] z-[55] mx-auto max-w-[30rem] border border-line bg-paper px-5 py-4 shadow-[0_12px_40px_-12px_rgba(28,27,24,0.35)] md:px-6 md:py-5 lg:bottom-7 lg:left-7 lg:right-auto lg:mx-0"
        >
          <p className="font-serif text-[1.0625rem] leading-snug md:text-[1.125rem]">{ui.consent.title}</p>
          <p className="mt-2 text-small text-ink-soft">{ui.consent.body}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <button
              type="button"
              onClick={() => saveConsent({ mapas: true })}
              className="min-h-11 border border-ink bg-ink px-5 font-sans text-small text-paper transition-colors duration-500 hover:bg-night"
            >
              {ui.consent.accept}
            </button>
            {/* Mismo peso visual que aceptar: rechazar no se esconde. */}
            <button
              type="button"
              onClick={() => saveConsent({ mapas: false })}
              className="min-h-11 border border-line px-5 font-sans text-small text-ink transition-colors duration-500 hover:border-ink"
            >
              {ui.consent.reject}
            </button>
          </div>

          <p className="mt-3 font-sans text-micro text-muted">
            <TextLink href={routes.cookies}>{ui.consent.more}</TextLink>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
