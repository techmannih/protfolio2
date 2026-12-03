import { Mail, Github, Linkedin } from "lucide-react";
import { EditorialHeading } from "./EditorialHeading";
export function BookCall() {
  return (
    <section className="mb-16" aria-labelledby="contact-heading">
      <EditorialHeading number="07" title="Let’s talk." id="contact-heading" />
      <div className="border-t border-line/80 pt-6">
        <p className="text-xl font-medium tracking-tight sm:text-2xl">
          Tell me what you’re building.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Software development · Contract work · Open source
        </p>
        <a
          href="mailto:manishchaudharyttt@gmail.com"
          className="mt-5 inline-flex min-h-11 items-center gap-2 break-all text-sm font-medium underline decoration-foreground/25 underline-offset-4 hover:decoration-accent"
        >
          <Mail className="h-4 w-4 shrink-0" />
          manishchaudharyttt@gmail.com
        </a>
        <div className="cal-booking-shell mt-7 rounded-xl border border-line">
          <div className="rounded-lg border border-line bg-background p-6 sm:p-8">
            <h3 className="font-display text-2xl">Start a conversation.</h3>
            <p className="mt-3 max-w-prose text-base text-muted-foreground">
              Share the role, project or problem you have in mind. Email is the
              best way to reach me and arrange a call.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="button primary"
                href="mailto:manishchaudharyttt@gmail.com?subject=Let%27s%20work%20together"
              >
                Send an email
              </a>
              <a className="button secondary" href="/resume/">
                View résumé
              </a>
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>Faridabad, India · IST</span>
          <div className="flex gap-5">
            <a
              href="https://github.com/techmannih"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/techmannih/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
