"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { appointmentHref } from "@/content/navigation";
import { photos, type Photo } from "@/content/photos";
import { placeholders, site } from "@/content/site";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { duration, easeCalm } from "@/lib/motion";
import { Container } from "@/components/ui/Container";
import { CtaLink } from "@/components/ui/CtaLink";
import { Cinema } from "@/components/ui/Cinema";
import { LineReveal } from "@/components/ui/LineReveal";
import { Pending } from "@/components/ui/Pending";
import { SectionLabel } from "@/components/ui/SectionLabel";

type Mode = {
  id: "presencial" | "online";
  label: string;
  lead: ReactNode;
  text: string;
  details: ReactNode[];
  /** Fotografía del centro para esta modalidad. */
  photo: Photo;
};

const modes: Mode[] = [
  {
    id: "presencial",
    label: ui.inPerson,
    lead: (
      <>
        {ui.inPersonOffice}{" "}
        <Pending value={site.contact.locationShort} placeholder={placeholders.location} />
      </>
    ),
    text: ui.inPersonText,
    details: [
      ui.sessionLength(site.session.durationMinutes),
      <Pending key="address" value={site.contact.address} placeholder={placeholders.address} />,
    ],
    photo: photos.salaEspera,
  },
  {
    id: "online",
    label: ui.online,
    lead: ui.onlineLead,
    text: ui.onlineText,
    details: [ui.sessionLength(site.session.durationMinutes), ui.forTeensAndAdults],
    photo: photos.sesionOnline,
  },
];

export function Modalities() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const uid = useId();
  const mode = modes[index];

  const onKeyDown = (e: KeyboardEvent) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? 1 : index === 0 ? 1 : 0;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby={`${uid}-title`} className="border-t border-line bg-shell py-24 md:py-36">
      <Container grid>
        <div className="col-span-full md:col-span-6 lg:col-span-6">
          <SectionLabel index="06">{ui.modalitiesLabel}</SectionLabel>
          <LineReveal
            id={`${uid}-title`}
            lines={ui.modalitiesTitle}
            className="font-serif text-title font-[340]"
          />
        </div>

        <div
          role="tablist"
          aria-label={ui.modalityTablistLabel}
          className="col-span-full mt-10 flex items-baseline gap-5 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-end lg:justify-end"
        >
          {modes.map((m, i) => {
            const selected = i === index;
            return (
              <div key={m.id} className="flex items-baseline gap-5">
                {i > 0 && (
                  <span aria-hidden="true" className="font-serif text-heading text-line">
                    /
                  </span>
                )}
                <button
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`${uid}-tab-${m.id}`}
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(i)}
                  onKeyDown={onKeyDown}
                  className={cn(
                    "relative cursor-pointer pb-2 font-serif text-heading transition-colors duration-500",
                    selected ? "text-ink" : "text-muted hover:text-ink-soft",
                  )}
                >
                  {m.label}
                  {selected && (
                    <motion.span
                      layoutId={`${uid}-mode`}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-ink"
                      transition={{ duration: duration.base, ease: easeCalm }}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="col-span-full mt-10 md:col-span-8 lg:col-span-7 lg:mt-16">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/10]">
            <AnimatePresence initial={false}>
              <motion.div
                key={mode.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: easeCalm }}
              >
                <Cinema
                  photo={mode.photo}
                  ratio="wide"
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  treatment="daylight"
                  reveal="none"
                  className="h-full w-full"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${mode.id}`}
          className="col-span-full mt-10 md:col-span-6 lg:col-span-4 lg:col-start-9 lg:mt-16 lg:self-end"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: duration.base, ease: easeCalm }}
            >
              <p className="font-serif text-lead">{mode.lead}</p>
              <p className="mt-4 text-body text-ink-soft">{mode.text}</p>
              <ul className="mt-8 border-t border-line">
                {mode.details.map((d, i) => (
                  <li key={i} className="border-b border-line py-3 text-small text-ink-soft">
                    {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          <div className="mt-9">
            <CtaLink href={appointmentHref}>{ui.bookAppointment}</CtaLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
