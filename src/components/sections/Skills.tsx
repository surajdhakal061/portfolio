"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Section } from "../Section";
import { skillCategories } from "@/data/portfolio";

/**
 * Skills grouped by category with animated appearance.
 */
export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <Section
      id="skills"
      title="Skills"
      subtitle="Technologies and tools I work with."
    >
      <div ref={ref} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, i) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-border bg-muted px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent/30 hover:bg-accent/10 hover:text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
