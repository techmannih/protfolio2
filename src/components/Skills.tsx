import {
  Database,
  FlaskConical,
  MonitorSmartphone,
  ServerCog,
  Terminal,
} from "lucide-react";
import { EditorialHeading } from "./EditorialHeading";
const categories = [
  {
    name: "Frontend",
    icon: MonitorSmartphone,
    items: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    name: "Backend",
    icon: ServerCog,
    items: ["TypeScript", "Node.js", "Express", "REST APIs", "Redis", "BullMQ"],
  },
  {
    name: "Databases & ORMs",
    icon: Database,
    items: ["SQL", "PostgreSQL", "Drizzle ORM", "MySQL", "MongoDB"],
  },
  {
    name: "Testing",
    icon: FlaskConical,
    items: [
      "Vitest",
      "Playwright",
      "Unit testing",
      "Integration testing",
      "E2E testing",
    ],
  },
  {
    name: "Developer tools",
    icon: Terminal,
    items: ["Git", "GitHub Actions", "Docker", "CLI development"],
  },
];
export function Skills() {
  return (
    <section className="mb-16 md:mb-20" aria-labelledby="skills-heading">
      <EditorialHeading number="06" title="Stack" id="skills-heading" />
      <div className="border-t border-foreground/15">
        {categories.map((g, i) => (
          <div
            key={g.name}
            className="grid gap-3 border-b border-foreground/15 py-6 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8 sm:py-7"
          >
            <div className="flex items-center gap-3">
              <span className="type-numeral text-base text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <g.icon className="h-3.5 w-3.5 shrink-0 text-foreground/55" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                {g.name}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center rounded-md border border-line/80 bg-card px-2.5 py-1 font-mono text-xs uppercase tracking-wide text-foreground/85 transition-colors hover:border-foreground/30 hover:bg-canvas-muted"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
