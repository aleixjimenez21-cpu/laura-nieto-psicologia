"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { waHref } from "@/content/site";
import { ui } from "@/content/ui";
import { duration, easeCalm } from "@/lib/motion";

/**
 * Botón flotante de WhatsApp (abajo a la derecha).
 * ------------------------------------------------------------------
 * Es el canal que el centro ya usa, así que conviene tenerlo siempre a
 * mano. Aparece en cuanto se empieza a leer, no de entrada: sobre el
 * hero taparía parte de la fotografía y compite con "Pedir cita".
 *
 * No se dibuja el logotipo de WhatsApp: es una marca registrada. Se usa
 * un icono de conversación propio y el nombre escrito, que identifica
 * el canal igual de bien.
 *
 * COLOR — cambiar `TONO` si se prefiere otra cosa:
 *   "marca" (actual) · el azul marino del logotipo. Es el que mantiene
 *      la web coherente: con la paleta de marca puesta, un verde de
 *      otra empresa flotando encima se ve como un parche pegado.
 *      El nombre escrito al lado ya identifica el canal.
 *   "whatsapp" · verde oscuro de WhatsApp (#128C7E). Se reconoce antes,
 *      a cambio de romper la paleta.
 *   "verde-vivo" · el verde brillante de la app (#25D366). El que más
 *      llama y el que más desentona.
 *   "tinta" · el gris-negro de la web. El más discreto de todos.
 * ------------------------------------------------------------------
 */
const TONO: "marca" | "whatsapp" | "verde-vivo" | "tinta" = "marca";

const tono = {
  marca: "bg-brand-deep text-paper hover:bg-night",
  whatsapp: "bg-[#128C7E] text-white hover:bg-[#0e6f64]",
  "verde-vivo": "bg-[#25D366] text-[#07352c] hover:bg-[#1fb757]",
  tinta: "bg-ink text-paper hover:bg-night",
}[TONO];

function ChatGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-[22px] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Bocadillo de conversación genérico, con la colita abajo a la izquierda. */}
      <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.6 8.6 0 0 1-3.9-.9L3 21l1.9-5.1A8.6 8.6 0 0 1 4 12a8.38 8.38 0 0 1 8.5-8.5h.5A8.48 8.48 0 0 1 21 11v.5Z" />
    </svg>
  );
}

export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 420));

  if (!waHref) return null;

  return (
    <motion.div
      initial={false}
      animate={{ scale: visible ? 1 : 0.6, opacity: visible ? 1 : 0 }}
      transition={{ duration: duration.base, ease: easeCalm }}
      aria-hidden={!visible}
      // En móvil se eleva por encima de la barra fija de acciones; en
      // escritorio esa barra no existe y baja a su sitio.
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+4.75rem)] right-4 z-50 origin-bottom-right lg:bottom-7 lg:right-7"
    >
      <a
        href={waHref}
        target="_blank"
        rel="noopener"
        tabIndex={visible ? undefined : -1}
        aria-label={ui.whatsappAria}
        className={
          "group flex min-h-14 items-center gap-2.5 rounded-full px-4 font-sans text-small font-medium shadow-[0_6px_24px_-6px_rgba(28,27,24,0.45)] transition-colors duration-500 ease-[var(--ease-calm)] " +
          tono
        }
      >
        <ChatGlyph />
        {/* El nombre solo en escritorio: en móvil ocuparía demasiado y el
            icono, con su aria-label, ya se entiende. */}
        <span className="hidden pr-1 lg:inline">WhatsApp</span>
      </a>
    </motion.div>
  );
}
