"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { areas, topicHref } from "@/content/areas";
import { ui } from "@/content/ui";
import { cn } from "@/lib/cn";
import { duration, easeCalm } from "@/lib/motion";
import { Arrow } from "@/components/ui/Arrow";
import { Container } from "@/components/ui/Container";
import { LineReveal } from "@/components/ui/LineReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/TextLink";

const NOTE = ui.areasNote;

/**
 * Áreas de acompañamiento: tabs editoriales (patrón WAI-ARIA Tabs).
 * Solo un área visible a la vez para no saturar de información.
 */
export function Areas() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const uid = useId();
  const area = areas[index];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = areas.length - 1;
    const map: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    setIndex(map[e.key]);
    tabs.current[map[e.key]]?.focus();
  };

  return (
    <section id="areas" aria-labelledby={`${uid}-title`} className="border-t border-line bg-shell/60 py-24 md:py-36">
      <Container grid>
        <div className="col-span-full lg:col-span-9">
          <SectionLabel index="02">{ui.areasLabel}</SectionLabel>
          <LineReveal
            id={`${uid}-title`}
            lines={ui.areasTitle}
            className="mt-6 font-serif text-title font-[340]"
          />
        </div>

        {/* Tabs */}
        <div className="col-span-full mt-12 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-20">
        <div
          role="tablist"
          aria-label={ui.areasLabel}
          aria-orientation="vertical"
          className="grid grid-cols-4 border-b border-line lg:flex lg:flex-col lg:border-b-0 lg:border-t"
        >
          {areas.map((a, i) => {
            const selected = i === index;
            return (
              <button
                key={a.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`${uid}-tab-${a.id}`}
                aria-selected={selected}
                aria-controls={`${uid}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setIndex(i)}
                onKeyDown={onKeyDown}
                className={cn(
                  "group relative flex min-h-12 cursor-pointer items-center justify-center pb-3 pt-2 text-center transition-colors duration-500 lg:items-end lg:justify-between lg:border-b lg:border-line lg:py-6 lg:pl-8 lg:text-left",
                  selected ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                <span className="font-sans text-small font-medium lg:hidden">{a.shortTitle}</span>
                <span className="hidden max-w-[16ch] font-serif text-heading lg:inline-block">{a.title}</span>
                <span aria-hidden="true" className="hidden shrink-0 self-end pb-1.5 pl-5 font-sans text-micro text-muted tabular lg:inline-block">
                  {a.topics.length > 0 ? `${a.topics.length} ${ui.areasCount}` : ui.videocall}
                </span>
                {selected && (
                  <motion.span
                    layoutId={`${uid}-indicator`}
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[-1px] h-px bg-ink lg:inset-x-auto lg:bottom-auto lg:left-0 lg:top-1/2 lg:h-6 lg:w-px lg:-translate-y-1/2 lg:bg-sage-deep"
                    transition={{ duration: duration.base, ease: easeCalm }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-10 hidden max-w-[36ch] text-small text-muted lg:block">{NOTE}</p>
        </div>

        {/* Panel */}
        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${area.id}`}
          tabIndex={0}
          className="col-span-full mt-10 md:col-span-7 lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:mt-20 lg:min-h-[30rem]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: duration.base, ease: easeCalm }}
            >
              <h3 className="font-serif text-heading lg:sr-only">{area.title}</h3>
              <p className="mt-4 max-w-[46ch] text-lead text-ink-soft lg:mt-0">{area.intro}</p>

              {area.topics.length > 0 ? (
                <ul className="mt-10 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
                  {area.topics.map((topic, i) => (
                    <motion.li
                      key={topic.slug}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: duration.base, ease: easeCalm, delay: 0.08 + i * 0.035 }}
                      className="border-b border-line"
                    >
                      <Link
                        href={topicHref(area, topic)}
                        className="group flex min-h-12 items-center justify-between gap-3 py-3 text-body text-ink-soft transition-colors hover:text-ink"
                      >
                        {topic.label}
                        <Arrow className="text-muted opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-10 border-t border-line">
                  {area.notes?.map((note) => (
                    <li key={note} className="flex items-center gap-4 border-b border-line py-4 text-body text-ink-soft">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-sage" />
                      {note}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-9">
                <TextLink href={area.href} arrow className="text-body font-medium">
                  Explorar área
                </TextLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="col-span-full mt-12 max-w-[40ch] text-small text-muted lg:hidden">{NOTE}</p>
      </Container>
    </section>
  );
}
