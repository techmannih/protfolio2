import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { EditorialHeading } from "./EditorialHeading";
import { ContributionsGlobe } from "./ContributionsGlobe";
export function ExperienceHomeList() {
  return (
    <section className="mb-16 md:mb-20" aria-labelledby="experience-heading">
      <EditorialHeading
        number="02"
        title="Experience"
        id="experience-heading"
      />
      <div className="border-t border-line/80">
        {experiences.map((e) => (
          <Link
            key={e.slug}
            href={`/work/${e.slug}/`}
            className="group -mx-3 block border-b border-line/80 px-3 py-5 transition-colors hover:bg-canvas-muted/40 sm:-mx-4 sm:px-4"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-card">
                {e.slug === "prodigal-ai" ? (
                  <span className="font-mono text-sm text-accent">PA</span>
                ) : (
                  <Image src={`/${e.slug}.svg`} alt="" width={30} height={30} />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-semibold tracking-tight underline-offset-4 group-hover:underline sm:text-xl">
                  {e.company}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {e.role}
                </p>
                <p className="mt-1.5 font-mono text-xs text-muted-foreground sm:hidden">
                  {e.period}
                </p>
              </div>
              <div className="hidden shrink-0 text-right sm:block">
                <p className="font-mono text-xs text-muted-foreground">
                  {e.period}
                </p>
              </div>
              <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </div>
            <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-muted-foreground sm:ml-14">
              {e.summary}
            </p>
          </Link>
        ))}
      </div>
      <div className="mt-12">
        <ContributionsGlobe />
      </div>
    </section>
  );
}
