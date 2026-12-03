import { Archive } from "@/components/Archive";
import githubStats from "@/data/github-stats.json";
export const metadata = { title: "Work archive" };
export default function ArchivePage() {
  return (
    <main id="main" className="detail-page">
      <header className="detail-header">
        <p className="eyebrow">THE LONGER VIEW</p>
        <h1>
          The work archive<span className="accent">.</span>
        </h1>
        <p className="detail-deck">
          Smaller fixes, public contributions and projects I learned from.
        </p>
        <p className="small-note">
          Selected contributions to other organizations, accepted Gumboard
          commits, and public personal repositories. Personal repositories
          include prototypes and learning exercises. Snapshot: 21 November 2026.
        </p>
        <a
          className="text-link"
          href={githubStats.tscircuit.url}
          target="_blank"
          rel="noreferrer"
        >
          Browse {githubStats.tscircuit.displayCount} tscircuit merged PRs
        </a>
      </header>
      <Archive />
    </main>
  );
}
