"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Zap, Code, Download } from "lucide-react";
import { Section } from "../Section";
import { about } from "@/data/portfolio";

const iconMap: Record<string, React.ElementType> = {
  Shield,
  Zap,
  Code,
};

/**
 * About section with bio and highlight cards.
 */
export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <Section id="about" title="About Me" subtitle="A bit about who I am and what I do.">
      <div ref={ref} className="grid gap-8 md:grid-cols-2 md:gap-12">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            {about.bio}
          </p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-6"
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-link inline-flex items-center gap-2 text-sm font-medium transition-colors"
            >
              <Download className="h-4 w-4" />
              Download Full CV
            </a>
          </motion.div>
        </motion.div>

        {/* Highlight cards */}
        <div className="flex flex-col gap-4">
          {about.highlights.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="group rounded-none border border-border bg-card p-5 transition-all hover:border-accent/40 hover:shadow-sm"
              >
                <div className="mb-2 flex items-center gap-3">
                  {Icon && (
                    <div className="flex h-9 w-9 items-center justify-center rounded-none border border-border bg-muted text-accent transition-colors group-hover:bg-accent/10">
                      <Icon className="h-4 w-4" />
                    </div>
                  )}
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
