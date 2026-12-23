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
 * One project, read top to bottom: the preview whole and full width, then what
 * it solves, then the stack, then the links. No sideways scrolling and no
 * cropping — the preview is the same shape as the frame it sits in.
 */
export function ProjectBlock({ project, index, total }: { project: Project; index: number; total: number }) {
  const problem = project.details.find((d) => d.label === "Problem");
  const solution = project.details.find((d) => d.label === "Solution");
  const rest = project.details.filter((d) => d !== problem && d !== solution);
  const n = String(index + 1).padStart(2, "0");
  const source = sourceLabel(project);

  return (
    <Reveal as="article" className="border-t border-[var(--line)] pt-10">
      {/* The preview, in a plain window frame. Capped so it stays an
          illustration of the project rather than the whole screen. */}
      <div className="max-w-[640px] overflow-hidden rounded-[14px] border border-[var(--line-2)]">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] bg-sand px-4 py-2.5 font-mono text-[0.76rem] text-muted">
          <span>
            {n} <span className="text-ink">{project.name}</span>
          </span>
          {source && <span className="truncate">{source}</span>}
        </div>
        <div className="relative aspect-[640/384] bg-cream">
          <ProjectPreview project={project} priority={index === 0} fit="contain" />
        </div>
      </div>

      <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="chip">{project.category}</span>
          <h3 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-extrabold leading-[1.05] tracking-[-0.025em]">
            {project.name}
          </h3>
          <p className="mt-3 max-w-[48ch] text-[1.05rem] leading-[1.6] text-muted">{project.summary}</p>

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

        <div>
          {(problem || solution) && (
            <>
              <p className="label">Use case resolved</p>
              {problem && <p className="m-0 text-[0.98rem] leading-[1.6] text-muted">{problem.text}</p>}
              {solution && (
                <p className="mt-3 border-l-[3px] border-sage-mid pl-4 text-[0.98rem] leading-[1.6] text-ink">
                  {solution.text}
                </p>
              )}
            </>
          )}

          {rest.length > 0 && (
            <dl className="mt-7 grid gap-3">
              {rest.map((d) => (
                <div key={d.label} className="grid gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                  <dt className="font-mono text-[0.76rem] text-sage-deep">{d.label}</dt>
                  <dd className="m-0 text-[0.95rem] leading-[1.55] text-muted">{d.text}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className="label mt-8">Tech stack</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-8 text-right font-mono text-[0.76rem] text-muted/70">
        {n} / {String(total).padStart(2, "0")}
      </p>
    </Reveal>
  );
}
