"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Section } from "../Section";
import { skillCategories } from "@/data/portfolio";
import { 
  Coffee, 
  Terminal, 
  Database, 
  FileCode, 
  Zap, 
  ShieldCheck, 
  Cpu, 
  FastForward, 
  GitBranch, 
  TerminalSquare, 
  Box, 
  BarChart, 
  Network, 
  MessageSquare 
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Coffee,
  Terminal,
  Database,
  FileCode,
  Zap,
  ShieldCheck,
  Cpu,
  FastForward,
  GitBranch,
  TerminalSquare,
  Box,
  BarChart,
  Network,
  MessageSquare,
};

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
            className="rounded-none border border-border bg-card p-5"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => {
                const Icon = iconMap[skill.icon];
                return (
                  <span
                    key={skill.name}
                    className="flex items-center gap-1.5 rounded-none border border-border bg-muted px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                  >
                    {Icon && <Icon className="h-3.5 w-3.5" />}
                    {skill.name}
                  </span>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
