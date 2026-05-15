"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { navLinks } from "@/data/portfolio";

/**
 * Sticky navigation bar with mobile menu, theme toggle, and resume download.
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <a href="#" className="flex items-center gap-3 text-sm font-medium text-foreground">
          <span className="terminal-chip inline-flex items-center rounded-none px-2 py-1 text-[0.65rem] tracking-[0.25em]">
            sd@portfolio
          </span>
          <span className="hidden text-muted-foreground md:inline">cd ~/home</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-none px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="terminal-button hidden items-center gap-2 rounded-none px-3 py-2 text-sm font-medium text-foreground transition-colors md:flex"
          >
            <Download className="h-4 w-4" />
            resume.sh
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="terminal-button flex h-9 w-9 items-center justify-center rounded-none transition-colors lg:hidden"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="h-4 w-4 text-foreground" />
            ) : (
              <Menu className="h-4 w-4 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4 md:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-none px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="terminal-button mt-2 flex items-center gap-2 rounded-none px-3 py-2 text-sm font-medium text-foreground transition-colors"
              >
                <Download className="h-4 w-4" />
                resume.sh
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
