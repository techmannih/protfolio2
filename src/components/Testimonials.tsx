import { SectionHeading } from "./SectionHeading";
export function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <SectionHeading
        label="RECOGNITION"
        title="Trust, reflected in the work."
      />
      <div className="recognition-grid">
        <article>
          <span className="recognition-icon">{"{ }"}</span>
          <h3>Maintainer responsibility</h3>
          <p>
            Listed in CODEOWNERS across four tscircuit repositories, including
            shared rendering and component libraries.
          </p>
          <a
            className="text-link"
            href="https://github.com/tscircuit/circuit-to-canvas/blob/HEAD/.github/CODEOWNERS"
            target="_blank"
            rel="noreferrer"
          >
            View CODEOWNERS
          </a>
        </article>
        <article>
          <span className="recognition-icon">✓</span>
          <h3>Paid open-source work</h3>
          <p>
            Selected completed bounties have public, approved payment records on
            Algora.
          </p>
          <a
            className="text-link"
            href="https://algora.io/claims/cm59rd0wp0000jq03ba7hl4ne"
            target="_blank"
            rel="noreferrer"
          >
            View a paid claim
          </a>
        </article>
      </div>
    </section>
  );
}
