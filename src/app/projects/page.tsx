import Link from "next/link";
import { products } from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";
export const metadata = { title: "Selected work" };
export default function Projects() {
  return (
    <main id="main" className="listing-page">
      <header className="detail-header">
        <p className="eyebrow">PROJECTS</p>
        <h1>
          Software, in practice<span className="accent">.</span>
        </h1>
        <p className="detail-deck">
          Full-stack applications for customer support and reliable event
          delivery. The problem, my approach, and the source.
        </p>
      </header>
      <div className="project-list">
        {products.map((p) => (
          <article className="project-card" key={p.slug}>
            <ProjectVisual kind={p.visual} />
            <div className="project-copy">
              <p className="eyebrow">
                {p.kind} · {p.year}
              </p>
              <h2>
                <Link href={`/projects/${p.slug}/`}>{p.name}</Link>
              </h2>
              <p>{p.summary}</p>
              <div className="card-bottom">
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Link className="text-link" href={`/projects/${p.slug}/`}>
                  Explore project
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="archive-callout">
        <h2>There’s more in the archive.</h2>
        <p>Browse smaller contributions and earlier personal projects.</p>
        <Link className="button secondary" href="/archive/">
          Explore the archive
        </Link>
      </div>
    </main>
  );
}
