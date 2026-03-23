"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Radio, Brain, Server } from "lucide-react";
import { Section } from "../Section";
import { currentlyWorkingOn } from "@/data/portfolio";

const iconMap: Record<string, React.ElementType> = {
  Radio,
  Brain,
  Server,
};

/**
 * "Currently Working On" section showing active focus areas.
 */
export function CurrentlyWorkingOn() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <Section
      id="current"
      title="Currently Working On"
      subtitle="What I'm building and exploring right now."
    >
      <div ref={ref} className="grid gap-6 sm:grid-cols-3">
        {currentlyWorkingOn.map((item, i) => {
          const Icon = iconMap[item.icon];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.15 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:shadow-sm"
            >
              {/* Animated pulse background */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent/5 transition-transform group-hover:scale-150" />

              <div className="relative">
                {Icon && (
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                )}
                <h3 className="mb-2 text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
