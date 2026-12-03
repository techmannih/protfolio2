import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Resume" };

export default function Resume() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <main
        id="main"
        className="mx-auto max-w-[880px] px-4 pb-10 pt-3 sm:px-6 sm:pt-4"
      >
        <h1 className="sr-only">Resume</h1>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center font-mono text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/resume.pdf"
              download="manish resume.pdf"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-foreground/15 bg-foreground px-4 py-2 text-sm font-semibold text-background transition-colors hover:bg-background hover:text-foreground"
            >
              Download
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-line/90 bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
            >
              Open
            </a>
          </div>
        </div>
        <figure className="mx-auto w-full overflow-hidden rounded-sm border border-line/70 bg-white shadow-[0_18px_50px_-28px_rgba(47,52,55,0.35)]">
          <Image
            src="/resume-preview.png"
            alt="Manish Chaudhary resume — one page PDF preview"
            width={1391}
            height={1800}
            priority
            sizes="(max-width: 880px) 100vw, 880px"
            className="h-auto w-full"
          />
          <figcaption className="sr-only">
            Use Download to save the text-readable PDF, or Open to read it in a
            new tab.
          </figcaption>
        </figure>
      </main>
    </div>
  );
}
