import { Github, Linkedin, Heart } from "lucide-react";
import { contact } from "@/data/portfolio";

/**
 * Site footer with social links and copyright.
 */
export function Footer() {
  return (
    <footer className="border-t border-border bg-background/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between md:px-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Suraj Dhakal :: built with{" "}
          <Heart className="inline h-3 w-3 text-accent" /> terminal discipline.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={contact.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-accent"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href={contact.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-accent"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
