"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Building2, GraduationCap } from "lucide-react";
import { Section } from "../Section";
import { experiences } from "@/data/portfolio";

const typeIcons: Record<string, React.ElementType> = {
  "full-time": Briefcase,
  contract: Building2,
  intern: GraduationCap,
};

const typeBadgeColors: Record<string, string> = {
  "full-time": "bg-green-500/10 text-green-600 dark:text-green-400",
  contract: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  intern: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

/**
 * Timeline-style experience section.
 */
export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="My professional journey so far."
    >
      <div ref={ref} className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 hidden h-full w-px bg-border md:left-8 md:block" />

        <div className="flex flex-col gap-8">
          {experiences.map((exp, i) => {
            const Icon = typeIcons[exp.type];
            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                className="group relative md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-2 top-6 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-background md:left-6 md:flex">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                </div>

                {/* Card */}
                <div className="rounded-none border border-border bg-card p-6 transition-all hover:border-accent/40 hover:shadow-sm">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {exp.company}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {exp.role} · {exp.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-none px-2.5 py-1 text-xs font-medium ${typeBadgeColors[exp.type]}`}
                      >
                        {Icon && <Icon className="h-3 w-3" />}
                        {exp.type === "full-time"
                          ? "Full-time"
                          : exp.type === "contract"
                            ? "Contract"
                            : "Intern"}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent/60" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
