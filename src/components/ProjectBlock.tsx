import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "./ProjectPreview";
import { GitHubIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";

/** "poojawork102/plumbline" or "plumbline-azure.vercel.app" — whichever exists. */
function sourceLabel(p: Project) {
  if (p.live) return p.live.replace(/^https?:\/\//, "").replace(/\/$/, "");
  if (p.code) return p.code.replace(/^https?:\/\/github\.com\//, "");
  return null;
}

/**
 * One project across three columns: what it is, what it is built with, and
 * what it is for. Everything else lives on the case study page, so the row
 * stays readable at a glance.
 */
export function ProjectBlock({ project, index }: { project: Project; index: number }) {
  const problem = project.details.find((d) => d.label === "Problem");
  const solution = project.details.find((d) => d.label === "Solution");
  const n = String(index + 1).padStart(2, "0");
  const source = sourceLabel(project);

  return (
    <Reveal as="article" className="grid gap-x-10 gap-y-8 border-t border-[var(--line)] pt-10 lg:grid-cols-[1.4fr_0.75fr_1.05fr]">
      {/* 1. What it is. */}
      <div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[0.8rem] text-muted">{n}</span>
          <span className="chip">{project.category}</span>
        </div>
        <h3 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.4rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
          {project.name}
        </h3>
        <p className="mb-6 mt-2.5 max-w-[42ch] text-[0.98rem] leading-[1.55] text-muted">{project.summary}</p>

        <div className="overflow-hidden rounded-[12px] border border-[var(--line-2)]">
          {source && (
            <div className="truncate border-b border-[var(--line)] bg-sand px-3 py-2 font-mono text-[0.72rem] text-muted">
              {source}
            </div>
          )}
          <div className="relative aspect-[640/384] bg-cream">
            <ProjectPreview project={project} priority={index === 0} fit="contain" />
          </div>
        </div>
      </div>

      {/* 2. What it is built with. */}
      <div>
        <p className="label">Tech stack</p>
        <ul className="grid gap-2">
          {project.tech.map((t) => (
            <li key={t} className="font-mono text-[0.85rem] text-ink">
              <span className="mr-2.5 text-sage-deep">—</span>
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* 3. What it is for. */}
      <div>
        <p className="label">Major use case</p>
        {problem && <p className="m-0 text-[0.92rem] leading-[1.55] text-muted">{problem.text}</p>}
        {solution && (
          <p className="mt-3 border-l-[3px] border-sage-mid pl-4 text-[0.98rem] leading-[1.6] text-ink">
            {solution.text}
          </p>
        )}

        <div className="mt-7 flex flex-wrap gap-2.5">
          {project.live && (
            <a className="btn-sm" href={project.live} target="_blank" rel="noopener noreferrer">
              <Globe size={14} aria-hidden /> Live site
            </a>
          )}
          {project.code && (
            <a className="btn-sm" href={project.code} target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={15} /> Code
            </a>
          )}
          <Link className="btn-sm" href={`/projects/${project.slug}`}>
            Case study <ArrowUpRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
