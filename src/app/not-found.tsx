import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="detail-page">
      <header className="detail-header">
        <p className="eyebrow">PAGE NOT FOUND</p>
        <h1>This page took a wrong turn.</h1>
        <p className="detail-deck">
          The portfolio and selected work are still here.
        </p>
        <Link className="button primary" href="/">
          Back to home
        </Link>
      </header>
    </main>
  );
}
