"use client";

import { ReactNode, useRef } from "react";
import { motion, useInView } from "framer-motion";

/**
 * Reusable section wrapper with scroll-triggered fade-in animation.
 */
interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, subtitle, children, className = "" }: SectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id={id}
      ref={ref}
      className={`scroll-mt-20 px-4 py-16 md:px-6 md:py-24 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-6xl terminal-shell blocky-border"
      >
        <div className="terminal-header flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
          <div>
            <p className="terminal-label text-[0.65rem] font-medium">quest // {id}</p>
            <h2 className="mt-1 text-xl font-semibold tracking-[0.2em] text-foreground uppercase sm:text-2xl">
              {title}
            </h2>
          </div>
          {subtitle && (
            <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
              {subtitle}
            </p>
          )}
        </div>
        <div className="px-4 py-6 md:px-6 md:py-8">{children}</div>
      </motion.div>
    </section>
  );
}
