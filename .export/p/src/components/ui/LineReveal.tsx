"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";
import { easeCalm, duration, inView } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Props = {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** "mount" para la carga inicial; "view" al entrar en viewport. */
  trigger?: "mount" | "view";
  id?: string;
};

/**
 * Titular que se revela línea a línea desde una máscara.
 * El texto es un único heading semántico; cada línea es un span.
 */
export function LineReveal({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.12,
  trigger = "view",
  id,
}: Props) {
  const animateProps =
    trigger === "mount"
      ? { animate: "visible" as const }
      : { whileInView: "visible" as const, viewport: inView };

  return (
    <Tag id={id} className={className}>
      <motion.span className="block" initial="hidden" {...animateProps}>
        {lines.map((line, i) => (
          <Fragment key={line}>
            <span className={cn("block overflow-hidden pb-[0.08em] -mb-[0.08em]", lineClassName)}>
              <motion.span
                className="block will-change-transform"
                variants={{
                  hidden: { y: "105%" },
                  visible: {
                    y: "0%",
                    transition: { duration: duration.slower, ease: easeCalm, delay: delay + i * stagger },
                  },
                }}
              >
                {line}
              </motion.span>
            </span>
            {i < lines.length - 1 && " "}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}
