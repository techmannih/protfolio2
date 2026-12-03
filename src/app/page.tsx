import { HeroCover } from "@/components/HeroCover";
import { About } from "@/components/About";
import { ExperienceHomeList } from "@/components/ExperienceHomeList";
import { ProjectsHome } from "@/components/ProjectsHome";
import { Achievements } from "@/components/Achievements";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { BookCall } from "@/components/BookCall";
import { PageRail } from "@/components/PageRail";
export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <HeroCover />
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-12 pt-12 md:px-10 md:pb-14 md:pt-16 lg:px-12 lg:pt-20">
        <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[16rem_minmax(0,1fr)] xl:gap-16">
          <PageRail />
          <main id="main" className="min-w-0">
            {[
              { id: "about", Component: About },
              { id: "experience", Component: ExperienceHomeList },
              { id: "projects", Component: ProjectsHome },
              { id: "achievements", Component: Achievements },
              { id: "education", Component: Education },
              { id: "skills", Component: Skills },
              { id: "contact", Component: BookCall },
            ].map(({ id, Component }) => (
              <div key={id} id={id} className="scroll-mt-4 md:scroll-mt-10">
                <Component />
              </div>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
