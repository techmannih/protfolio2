import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/portfolio";
import { ProjectVisual } from "@/components/ProjectVisual";
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: products.find((p) => p.slug === slug)?.name ?? "Project" };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = products.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <main id="main" className="detail-page">
      <nav className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/projects/">Selected work</Link>
      </nav>
      <header className="detail-header">
        <p className="eyebrow">
          {p.kind} · {p.year}
        </p>
        <h1>{p.name}</h1>
        <p className="detail-deck">{p.summary}</p>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </header>
      <ProjectVisual kind={p.visual} />
      <section className="detail-section">
        <h2>The problem</h2>
        <p>{p.problem}</p>
      </section>
      <section className="detail-section">
        <h2>My approach</h2>
        <p>{p.approach}</p>
      </section>
      <section className="detail-section">
        <h2>What I implemented</h2>
        <ul className="bullet-list">
          {p.outcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>
      {p.links.length > 0 && (
        <section className="detail-section">
          <h2>Explore the project</h2>
          <div className="source-links">
            {p.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </section>
      )}
      <p className="small-note">{p.note}</p>
      <Link className="button secondary" href="/projects/">
        All selected work
      </Link>
    </main>
  );
}
