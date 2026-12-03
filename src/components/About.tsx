import type { ReactNode } from "react";
import { EditorialHeading } from "./EditorialHeading";
import { careerHighlights, recognition } from "@/data/career-highlights";
import githubStats from "@/data/github-stats.json";

const linkClass =
  "font-medium text-foreground underline-offset-4 hover:underline";
const points: ReactNode[] = [
  <span key="earnings">
    Earned more than{" "}
    <strong className="font-mono font-medium text-foreground">
      $20,000 USD
    </strong>{" "}
    through contract development and open-source work, including{" "}
    <a
      href="https://github.com/antiwork"
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      Antiwork
    </a>{" "}
    and{" "}
    <a
      href="https://tscircuit.com/"
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      tscircuit
    </a>
    .
  </span>,
  <span key="prs">
    <a
      href={githubStats.total.url}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {githubStats.total.displayCount} merged pull requests
    </a>{" "}
    on GitHub, including{" "}
    <a
      href={githubStats.tscircuit.url}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {githubStats.tscircuit.displayCount} at tscircuit
    </a>
    . Work across {careerHighlights.organizations} organizations.
  </span>,
  "Code owner for four repositories: footprinter, jscad-electronics, schematic-symbols and circuit-to-canvas.",
  <span key="bounties">
    Completed {recognition.completedBounties} bounties on{" "}
    <a
      href={careerHighlights.algoraUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      Algora
    </a>
    , earning{" "}
    <strong className="font-medium text-foreground">
      {careerHighlights.algoraBounties} USD
    </strong>
    .
  </span>,
];

export function About() {
  return (
    <section
      className="mb-16 md:mb-20 section-rise"
      aria-labelledby="about-heading"
    >
      <EditorialHeading number="01" title="About" id="about-heading" />
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-14">
        <div className="min-w-0 space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            I’m a{" "}
            <strong className="font-medium text-foreground">
              software developer based in Faridabad, India
            </strong>
            . I’ve worked on contract engineering at tscircuit and Antiwork, and
            built frontend features for Voyex and Conch ERP at Prodigal AI.
          </p>
          <p>
            I build web applications, API integrations and developer tools with{" "}
            <strong className="font-medium text-foreground">
              TypeScript, React, Next.js and Node.js
            </strong>
            . My work spans interfaces, database-backed workflows, reusable
            packages and automated tests.
          </p>
          <p>
            Across{" "}
            <strong className="font-medium text-foreground">
              {careerHighlights.remoteStartups} remote startups
            </strong>
            , I’ve worked on features from the interface through backend
            integration and regression testing, alongside maintaining
            open-source libraries.
          </p>
        </div>
        <ul className="min-w-0 divide-y divide-line/80 border-y border-line/80">
          {points.map((point, i) => (
            <li
              key={i}
              className="flex gap-4 py-3.5 text-base leading-relaxed text-muted-foreground"
            >
              <span className="type-numeral shrink-0 pt-0.5 text-[1.1rem] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
