"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import {
  about,
  contact,
  experiences,
  hero,
  projects,
  skillCategories,
  currentlyWorkingOn,
} from "@/data/portfolio";

type EntryKind = "system" | "command" | "output";

type TerminalEntry = {
  id: number;
  kind: EntryKind;
  command?: string;
  content: ReactNode;
};

const commandHelp = [
  ["help", "open the command codex"],
  ["whoami", "reveal the player card"],
  ["stats", "show RPG status"],
  ["about", "read the origin scroll"],
  ["experience", "review the quest log"],
  ["projects", "list crafted artifacts"],
  ["open <name|#>", "inspect an artifact"],
  ["skills", "show the skill tree"],
  ["current", "show active quests"],
  ["contact", "open the guild channel"],
  ["inventory", "show gear"],
  ["resume", "open resume link"],
  ["clear", "reset the terminal"],
  ["ls", "list available terminals"],
] as const;

const inventoryItems = [
  "Spring Boot Badge",
  "JWT Key",
  "Kafka Relic",
  "Docker Satchel",
  "PostgreSQL Crystal",
  "React Scroll",
] as const;

function createBootLog(): TerminalEntry[] {
  return [
    { id: 1, kind: "system", content: "boot complete :: guild console online" },
    { id: 2, kind: "system", content: "realm sync :: Lalitpur, Nepal" },
    { id: 3, kind: "system", content: "type help to open the command codex" },
  ];
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function findProject(input: string) {
  const normalized = slugify(input);
  return projects.find((project, index) => {
    return (
      normalized === String(index + 1) ||
      normalized === slugify(project.title) ||
      normalized === slugify(project.title.replace(/[^a-z0-9]+/gi, " "))
    );
  });
}

function SectionBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="terminal-panel rpg-panel border border-border p-4">
      <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-accent">
        <span className="h-2 w-2 rounded-none bg-accent" />
        {title}
      </div>
      <div className="space-y-2 text-sm leading-relaxed text-foreground">{children}</div>
    </div>
  );
}

export function TerminalPortfolio() {
  const [history, setHistory] = useState<TerminalEntry[]>(() => createBootLog());
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const outputEndRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(4);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [history]);

  const addEntry = (entry: Omit<TerminalEntry, "id">) => {
    setHistory((current) => [
      ...current,
      {
        id: nextId.current++,
        ...entry,
      },
    ]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const rawInput = input.trim();
    if (!rawInput) {
      return;
    }

    const [commandName, ...args] = rawInput.split(/\s+/);
    const command = commandName.toLowerCase();
    const argumentText = args.join(" ");

    addEntry({ kind: "command", command: rawInput, content: rawInput });

    if (command === "clear") {
      setHistory(createBootLog());
      setInput("");
      nextId.current = 4;
      return;
    }

    if (command === "help" || command === "ls") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="available commands">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {commandHelp.map(([name, description]) => (
                <div key={name} className="terminal-panel border border-border px-3 py-2">
                  <div className="font-semibold text-accent">{name}</div>
                  <div className="text-xs text-muted-foreground">{description}</div>
                </div>
              ))}
            </div>
          </SectionBlock>
        ),
      });
    } else if (command === "whoami") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="player card">
            <div className="space-y-1">
              <div className="text-lg font-semibold tracking-[0.18em] uppercase text-foreground">{hero.name}</div>
              <div className="text-accent">{hero.title}</div>
              <div className="text-muted-foreground">{hero.tagline}</div>
            </div>
          </SectionBlock>
        ),
      });
    } else if (command === "stats") {
      const level = 18 + experiences.length * 2;
      const xp = projects.length * 240 + skillCategories.length * 110;
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="rpg status">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Class", "Backend Mage"],
                ["Level", String(level)],
                ["XP", `${xp} / ${xp + 600}`],
                ["Realm", "Pokhara, Nepal"],
              ].map(([label, value]) => (
                <div key={label} className="terminal-panel border border-border px-3 py-2">
                  <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{label}</div>
                  <div className="mt-1 text-base font-semibold text-foreground">{value}</div>
                </div>
              ))}
            </div>
          </SectionBlock>
        ),
      });
    } else if (command === "about") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="biography">
            <p>{about.bio}</p>
            <div className="pt-2 text-accent">special abilities</div>
            <ul className="space-y-1 text-muted-foreground">
              {about.highlights.map((item) => (
                <li key={item.title}>- {item.title}: {item.description}</li>
              ))}
            </ul>
          </SectionBlock>
        ),
      });
    } else if (command === "experience") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="quest history">
            <div className="space-y-4">
              {experiences.map((experience) => (
                <div key={`${experience.company}-${experience.period}`} className="terminal-panel border border-border p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-semibold text-foreground">{experience.company}</div>
                    <div className="text-xs text-muted-foreground">{experience.period}</div>
                  </div>
                  <div className="text-sm text-accent">
                    {experience.role} :: {experience.location}
                  </div>
                  <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {experience.highlights.slice(0, 3).map((highlight) => (
                      <div key={highlight}>- {highlight}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionBlock>
        ),
      });
    } else if (command === "projects") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="project ledger">
            <div className="space-y-3">
              {projects.map((project, index) => (
                <div key={project.title} className="terminal-panel border border-border p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-accent">[{index + 1}]</span>
                    <span className="font-semibold text-foreground">{project.title}</span>
                    {project.featured && (
                      <span className="terminal-chip rounded-none px-2 py-0.5 text-[0.65rem]">featured</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
                  <div className="mt-2 text-xs text-foreground">tech: {project.techStack.join(" | ")}</div>
                </div>
              ))}
            </div>
          </SectionBlock>
        ),
      });
    } else if (command === "open") {
      const project = findProject(argumentText);
      addEntry({
        kind: "output",
        content: project ? (
          <SectionBlock title={`project // ${project.title}`}>
            <p>{project.description}</p>
            <div className="text-accent">tech stack</div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="terminal-chip rounded-none px-2 py-1 text-xs">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2 text-sm">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent"
                >
                  <Github className="h-4 w-4" /> source
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent"
                >
                  <ExternalLink className="h-4 w-4" /> demo
                </a>
              )}
            </div>
          </SectionBlock>
        ) : (
          <SectionBlock title="project lookup failed">
            <p>Use `open 1`, `open authsphere`, or `open notime`.</p>
          </SectionBlock>
        ),
      });
    } else if (command === "skills") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="skill tree">
            <div className="space-y-3">
              {skillCategories.map((category) => (
                <div key={category.name} className="terminal-panel border border-border p-3">
                  <div className="mb-2 font-semibold text-accent">{category.name}</div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span key={skill.name} className="terminal-chip rounded-none px-2 py-1 text-xs">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionBlock>
        ),
      });
    } else if (command === "current" || command === "quest") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="active quests">
            <div className="space-y-2">
              {currentlyWorkingOn.map((item, index) => (
                <div key={item.title} className="terminal-panel border border-border p-3">
                  <div className="flex items-center gap-2 text-accent">
                    <span>[{index + 1}]</span>
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </SectionBlock>
        ),
      });
    } else if (command === "inventory") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="inventory">
            <div className="flex flex-wrap gap-2">
              {inventoryItems.map((item) => (
                <span
                  key={item}
                  className="terminal-chip rounded-none px-3 py-1 text-xs uppercase tracking-[0.18em]"
                >
                  {item}
                </span>
              ))}
            </div>
          </SectionBlock>
        ),
      });
    } else if (command === "contact") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="contact panel">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Mail className="h-4 w-4 text-accent" />
                {contact.email}
              </div>
              {contact.phones.map((phone) => (
                <div key={phone} className="flex items-center gap-2 text-sm text-foreground">
                  <Terminal className="h-4 w-4 text-accent" />
                  {phone}
                </div>
              ))}
              <div className="flex items-center gap-2 text-sm text-foreground">
                <MapPin className="h-4 w-4 text-accent" />
                {contact.location}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={contact.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent"
                >
                  <Github className="h-4 w-4" /> github
                </a>
                <a
                  href={contact.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent"
                >
                  <Linkedin className="h-4 w-4" /> linkedin
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent"
                >
                  <Download className="h-4 w-4" /> resume
                </a>
              </div>
            </div>
          </SectionBlock>
        ),
      });
    } else if (command === "resume") {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="resume link">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent"
            >
              <Download className="h-4 w-4" /> open resume.pdf
            </a>
          </SectionBlock>
        ),
      });
    } else {
      addEntry({
        kind: "output",
        content: (
          <SectionBlock title="unknown command">
            <p>Command not found: {rawInput}</p>
            <p>Type `help` to view the command list.</p>
          </SectionBlock>
        ),
      });
    }

    setInput("");
  };

  return (
    <main className="min-h-screen w-full px-0 py-0">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="terminal-shell blocky-border rpg-shell flex min-h-screen w-full flex-col overflow-hidden"
      >
        <div className="terminal-header rpg-banner flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <span className="terminal-chip rounded-none px-2 py-1 text-[0.65rem] uppercase tracking-[0.3em]">
              SD // Guild Console
            </span>
            <span className="hidden text-xs text-muted-foreground md:inline">type help to begin</span>
          </div>
          <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">class: backend mage</div>
        </div>

        <div className="grid flex-1 min-h-0 gap-0 border-t border-border lg:grid-cols-[1fr_280px]">
          <div className="terminal-output min-h-0 overflow-y-auto px-4 py-4 md:px-6">
            <div className="space-y-4">
              {history.map((entry) => (
                <div key={entry.id} className="space-y-2">
                  {entry.kind === "command" && (
                    <div className="flex items-start gap-2 text-sm text-foreground">
                      <span className="text-accent">suraj@portfolio:~$</span>
                      <span>{entry.command}</span>
                    </div>
                  )}
                  {entry.kind === "system" && (
                    <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{entry.content}</div>
                  )}
                  {entry.kind === "output" && <div>{entry.content}</div>}
                </div>
              ))}
              <div ref={outputEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="mt-6 flex items-center gap-3 border-t border-border pt-4">
              <span className="text-sm text-accent">suraj@portfolio:~$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="type help, about, projects..."
                autoComplete="off"
                spellCheck={false}
                className="terminal-input flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </form>
          </div>

          <aside className="border-t border-border bg-[rgba(11,16,36,0.72)] p-4 lg:border-l lg:border-t-0 md:p-6">
            <div className="terminal-panel rpg-panel border border-border p-4">
              <div className="mb-3 text-xs uppercase tracking-[0.24em] text-accent">status sigil</div>
              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-muted-foreground">player</div>
                  <div className="font-semibold text-foreground">Suraj Dhakal</div>
                </div>
                <div>
                  <div className="text-muted-foreground">class</div>
                  <div className="font-semibold text-foreground">Backend Mage</div>
                </div>
                <div>
                  <div className="text-muted-foreground">quest</div>
                  <div className="font-semibold text-foreground">Building secure systems</div>
                </div>
                <div>
                  <div className="text-muted-foreground">mana</div>
                  <div className="font-semibold text-foreground">Spring Boot / Kafka / JWT</div>
                </div>
              </div>
            </div>

            <div className="mt-4 terminal-panel rpg-panel border border-border p-4">
              <div className="mb-3 text-xs uppercase tracking-[0.24em] text-accent">quick runes</div>
              <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.18em]">
                {["help", "about", "projects", "skills", "contact", "clear"].map((name) => (
                  <span key={name} className="terminal-chip rounded-none px-2 py-1">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </motion.section>
    </main>
  );
}