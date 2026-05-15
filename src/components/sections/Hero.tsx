"use client";

import { motion } from "framer-motion";
import { ArrowDown, ExternalLink, Download } from "lucide-react";
import { hero } from "@/data/portfolio";

/**
 * Hero section with animated grid background, name, tagline, and CTA buttons.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 md:px-6"
    >
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(125,255,133,0.08),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(125,255,133,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(125,255,133,0.12)_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-5xl terminal-shell blocky-border overflow-hidden">
        <div className="terminal-header flex items-center justify-between px-4 py-3 text-xs text-muted-foreground md:px-6">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-none border border-accent bg-accent/20" />
            <span>portfolio.exe</span>
          </div>
          <span>session: live</span>
        </div>

        <div className="px-4 py-8 md:px-8 md:py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="terminal-chip inline-flex items-center gap-2 rounded-none px-4 py-1.5 text-xs uppercase tracking-[0.2em]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-none bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-none bg-green-500" />
            </span>
            online :: available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-6 text-4xl font-bold tracking-[0.12em] text-foreground uppercase sm:text-5xl md:text-6xl"
          >
            {hero.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-4 text-lg font-medium text-accent sm:text-xl md:text-2xl"
          >
            <span className="terminal-label">{hero.title}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {hero.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href={hero.cta.primary.href}
              className="terminal-button group inline-flex items-center gap-2 rounded-none px-6 py-3 text-sm font-medium text-foreground transition-all hover:text-accent"
            >
              {hero.cta.primary.label}
              <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={hero.cta.secondary.href}
              className="terminal-button inline-flex items-center gap-2 rounded-none px-6 py-3 text-sm font-medium text-foreground transition-colors"
            >
              {hero.cta.secondary.label}
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-button inline-flex items-center gap-2 rounded-none px-6 py-3 text-sm font-medium text-foreground transition-colors"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>
        </div>

        <div className="border-t border-border px-4 py-4 text-sm text-muted-foreground md:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="terminal-label text-[0.65rem]">output</span>
            <span className="text-accent">$</span>
            <span>{hero.tagline}</span>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="h-5 w-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}
