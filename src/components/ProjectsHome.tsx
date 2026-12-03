import Link from "next/link";
import { products } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { EditorialHeading } from "./EditorialHeading";
export function ProjectsHome() {
  return (
    <section className="mb-16 md:mb-20" aria-labelledby="projects-heading">
      <EditorialHeading
        number="03"
        title="Selected work"
        id="projects-heading"
        description="Web applications and developer tools, with the problem, approach and my contribution."
      />
      <ul className="grid list-none gap-10 border-b border-line/80 pb-9 md:grid-cols-2 md:gap-8">
        {products.slice(0, 2).map((p) => (
          <li key={p.slug} className="min-w-0">
            <article className="flex h-full flex-col gap-6">
              <Link
                href={`/projects/${p.slug}/`}
                className="group block overflow-hidden rounded-lg border border-foreground/10 bg-muted"
                aria-label={`Explore ${p.name}`}
              >
                <ProjectVisual kind={p.visual} />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="text-xs font-medium text-muted-foreground">
                  <span className="text-accent">{p.kind}</span> · {p.year}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  <Link
                    href={`/projects/${p.slug}/`}
                    className="hover:underline underline-offset-4"
                  >
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
                  {p.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-md bg-muted/60 px-2 py-1 text-xs text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5">
                  <Link
                    href={`/projects/${p.slug}/`}
                    className="inline-flex min-h-10 items-center text-sm font-medium hover:underline"
                  >
                    Read case study
                  </Link>
                  {p.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center text-sm text-muted-foreground hover:underline"
                    >
                      {l.label === "View source" ? "Code" : "Live demo"}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <Link
        href="/projects/"
        className="mt-5 inline-flex min-h-10 items-center text-sm text-muted-foreground hover:text-accent"
      >
        All projects
      </Link>
    </section>
  );
}
