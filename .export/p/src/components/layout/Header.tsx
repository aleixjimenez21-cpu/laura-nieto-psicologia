"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { appointmentHref, mainNav } from "@/content/navigation";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { duration, easeCalm, heroTimeline } from "@/lib/motion";
import { CtaLink } from "@/components/ui/CtaLink";
import { Brand } from "./Brand";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  const solid = scrolled && !open;

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: duration.slow, ease: easeCalm, delay: heroTimeline.header }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-700 ease-[var(--ease-calm)]",
          solid ? "border-line/70 bg-paper/80 backdrop-blur-md" : "border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 transition-[height] duration-700 ease-[var(--ease-calm)] sm:px-8 lg:px-12 xl:px-16",
            scrolled ? "h-16" : "h-20 lg:h-24",
          )}
        >
          <Brand onClick={() => setOpen(false)} />

          <nav aria-label={ui.menu} className="hidden lg:block">
            <ul className="flex items-center gap-10 font-sans text-small">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                    className="link-quiet py-2 text-ink-soft transition-colors duration-300 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Selector de idioma: visible en escritorio junto a la acción
                principal; en móvil vive dentro del menú, para no competir
                con "Pedir cita" en una barra tan estrecha. */}
            <div className="mr-4 hidden lg:block">
              <LanguageSwitch />
            </div>
            <div className="hidden lg:block">
              <CtaLink href={appointmentHref} size="sm">
                {ui.bookAppointment}
              </CtaLink>
            </div>

            <Link
              href={appointmentHref}
              className={cn(
                "link-quiet mr-3 font-sans text-small font-medium transition-opacity duration-500 lg:hidden",
                open && "pointer-events-none opacity-0",
              )}
              tabIndex={open ? -1 : undefined}
            >
              {ui.bookAppointment}
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="group -mr-2 flex min-h-11 items-center gap-3 px-2 font-sans text-small lg:hidden"
            >
              <span className="sr-only">{open ? ui.closeMenu : ui.openMenu}</span>
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-6 bg-ink transition-transform duration-500 ease-[var(--ease-calm)]",
                    open && "translate-y-1.5 rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px bg-ink transition-[transform,width] duration-500 ease-[var(--ease-calm)]",
                    open ? "w-6 -translate-y-1.5 -rotate-45" : "w-4",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={close} toggleRef={toggleRef} />
    </>
  );
}
