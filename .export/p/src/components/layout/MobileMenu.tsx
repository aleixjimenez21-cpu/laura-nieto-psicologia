"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, type RefObject } from "react";
import { appointmentHref, areaNav, mainNav, secondaryNav } from "@/content/navigation";
import { placeholders, site } from "@/content/site";
import { easeBreath, easeCalm } from "@/lib/motion";
import { Arrow } from "@/components/ui/Arrow";
import { CtaLink } from "@/components/ui/CtaLink";
import { ui } from "@/content/ui";
import { LanguageSwitch } from "./LanguageSwitch";
import { Pending } from "@/components/ui/Pending";

type Props = { open: boolean; onClose: () => void; toggleRef: RefObject<HTMLButtonElement | null> };

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({ open, onClose, toggleRef }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Bloqueo de scroll, Escape y foco atrapado entre el panel y el botón.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";

    const firstLink = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
    const t = window.setTimeout(() => firstLink?.focus({ preventScroll: true }), 350);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = [
        toggleRef.current,
        ...Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)),
      ].filter(Boolean) as HTMLElement[];
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, toggleRef]);

  // Cierra al pasar a desktop.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mql.matches && open && onClose();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={ui.menu}
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-paper px-5 pb-8 pt-24 sm:px-8 lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.6, ease: easeBreath, delay: 0.1 } }}
          transition={{ duration: 0.8, ease: easeBreath }}
        >
          <nav aria-label={ui.mobileMenuLabel} className="flex-1">
            <ul className="border-t border-line">
              {[{ label: ui.home, href: "/" }, ...mainNav].map((item, i) => (
                <motion.li
                  key={item.href}
                  className="border-b border-line"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.9, ease: easeCalm, delay: 0.25 + i * 0.06 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between py-4 font-serif text-[2rem] leading-tight tracking-[-0.015em]"
                  >
                    {item.label}
                    <span className="font-sans text-body text-muted">
                      <Arrow className="transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1" />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.9, ease: easeCalm, delay: 0.6 }}
              className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 font-sans text-small"
            >
              <div>
                <p className="mb-3 text-micro text-muted">{ui.areasShort}</p>
                <ul className="space-y-1">
                  {areaNav.map((a) => (
                    <li key={a.href}>
                      <Link href={a.href} onClick={onClose} className="link-quiet inline-block py-1.5">
                        {a.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-3 text-micro text-muted">{ui.footerContact}</p>
                <ul className="mb-5 space-y-1">
                  {secondaryNav.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={onClose} className="link-quiet inline-block py-1.5">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2.5 text-ink-soft">
                  <li><Pending value={site.contact.phone} placeholder={placeholders.phone} /></li>
                  <li><Pending value={site.contact.whatsapp} placeholder={placeholders.whatsapp} /></li>
                  <li className="break-all"><Pending value={site.contact.email} placeholder={placeholders.email} /></li>
                </ul>
              </div>
            </motion.div>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.9, ease: easeCalm, delay: 0.7 }}
            className="mt-10 flex items-center justify-between border-t border-line pt-6"
          >
            <CtaLink href={appointmentHref} onClick={onClose}>{ui.bookAppointment}</CtaLink>
            {/* El cambio de idioma vive aquí en móvil. */}
            <LanguageSwitch onNavigate={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
