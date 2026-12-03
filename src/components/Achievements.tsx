import { careerHighlights, recognition } from "@/data/career-highlights";
import { EditorialHeading } from "./EditorialHeading";

const mentoring = [
  {
    title: `Hackathon judge · ${recognition.hackathonsJudged} event`,
    detail:
      "Evaluated hackathon projects and shared feedback on implementation and presentation.",
  },
  {
    title: `Hackathon mentor · ${recognition.hackathonsMentored} events`,
    detail:
      "Guided teams on frontend and backend development, debugging and project delivery.",
  },
  {
    title: `Open-source mentor · ${recognition.openSourceProgramsMentored} programs`,
    detail:
      "Helped contributors with version control, collaborative development and pull-request workflows.",
  },
];

export function Achievements() {
  return (
    <section className="mb-16 md:mb-20" aria-labelledby="achievements-heading">
      <EditorialHeading
        number="04"
        title="Achievements"
        id="achievements-heading"
      />
      <div className="space-y-8">
        <div className="border-y border-line/80 py-6">
          <h3 className="font-display text-xl font-semibold sm:text-2xl">
            Bounty hunter · {recognition.completedBounties} completed bounties
          </h3>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">
            Earned{" "}
            <strong className="font-medium text-foreground">
              {careerHighlights.algoraBounties} USD
            </strong>{" "}
            through open-source bounties on{" "}
            <a
              href={careerHighlights.algoraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-accent"
            >
              Algora.io
            </a>
            , contributing features, fixes and tests. Included in my{" "}
            {careerHighlights.totalEarnings} total earnings.
          </p>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold sm:text-2xl">
            Mentorship &amp; hackathons
          </h3>
          <ul className="mt-4 divide-y divide-line/80 border-y border-line/80">
            {mentoring.map((item) => (
              <li key={item.title} className="py-4">
                <h4 className="text-base font-semibold">{item.title}</h4>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold sm:text-2xl">
            Certifications
          </h3>
          <ul className="mt-4 divide-y divide-line/80 border-y border-line/80">
            {recognition.certifications.map((certificate) => (
              <li
                key={certificate.name}
                className="flex flex-col gap-1 py-4 text-base sm:flex-row sm:justify-between sm:gap-5"
              >
                <span className="font-medium">{certificate.name}</span>
                <span className="shrink-0 text-muted-foreground">
                  {certificate.issuer}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
