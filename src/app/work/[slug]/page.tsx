import Link from "next/link";
import { notFound } from "next/navigation";
import { experiences } from "@/data/portfolio";
export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: experiences.find((e) => e.slug === slug)?.company ?? "Experience",
  };
}
export default async function ExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const e = experiences.find((e) => e.slug === slug);
  if (!e) notFound();
  return (
    <main id="main" className="detail-page">
      <nav className="breadcrumbs">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/#experience">Experience</Link>
      </nav>
      <header className="detail-header">
        <span className="org-mark large">{e.mark}</span>
        <p className="eyebrow">{e.period}</p>
        <h1>{e.company}</h1>
        <p className="detail-deck">{e.summary}</p>
        <div className="tags">
          {e.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </header>
      <section className="detail-section">
        <h2>My role</h2>
        <div className="role-timeline">
          {e.roles.map((r) => (
            <article key={r.title}>
              <span>{r.period}</span>
              <h3>{r.title}</h3>
              <p>{r.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="detail-section">
        <h2>What I worked on</h2>
        <ul className="bullet-list">
          {e.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </section>
      {e.links.length > 0 && (
        <section className="detail-section">
          <h2>Explore the work</h2>
          <div className="source-links">
            {e.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </section>
      )}
      <Link className="button secondary" href="/#experience">
        Back to experience
      </Link>
    </main>
  );
}
