"use client";

import { useState } from "react";
import { Terminal, ScrollText } from "lucide-react";
import { TerminalPortfolio } from "@/components/TerminalPortfolio";
import { NormalPortfolio } from "@/components/NormalPortfolio";

type UIMode = "terminal" | "classic";

/**
 * Toggle between the command-driven terminal and the classic scroll UI.
 */
export function ModeSwitcher() {
  const [mode, setMode] = useState<UIMode>("classic");

  return (
    <div data-ui-mode={mode} className="min-h-screen">
      <div className="mode-toggle">
        <button
          type="button"
          onClick={() => setMode("terminal")}
          className={`mode-toggle__button ${mode === "terminal" ? "is-active" : ""}`}
          aria-pressed={mode === "terminal"}
        >
          <Terminal className="h-4 w-4" />
          Terminal
        </button>
        <button
          type="button"
          onClick={() => setMode("classic")}
          className={`mode-toggle__button ${mode === "classic" ? "is-active" : ""}`}
          aria-pressed={mode === "classic"}
        >
          <ScrollText className="h-4 w-4" />
          Classic
        </button>
      </div>

      {mode === "terminal" ? <TerminalPortfolio /> : <NormalPortfolio />}
    </div>
  );
}
