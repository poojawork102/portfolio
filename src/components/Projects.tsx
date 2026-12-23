import { PROJECTS } from "@/data/projects";
import { ProjectBlock } from "./ProjectBlock";
import { BurstText } from "./BurstText";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label">Projects</p>
            <BurstText as="h2" className="h2">
              Things I&apos;ve built
            </BurstText>
          </div>
          <span className="font-mono text-[0.92rem] text-muted">{PROJECTS.length} projects</span>
        </Reveal>

        {/* One layout everywhere: each project read straight down the page. */}
        <div className="grid gap-16">
          {PROJECTS.map((p, i) => (
            <ProjectBlock key={p.slug} project={p} index={i} total={PROJECTS.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
