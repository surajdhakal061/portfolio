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
      className={`scroll-mt-20 px-6 py-20 md:py-28 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-6xl"
      >
        {/* Section header */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
            <span className="text-accent">.</span>
          </h2>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </motion.div>
    </section>
  );
}
