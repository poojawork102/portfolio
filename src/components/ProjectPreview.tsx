import Image from "next/image";
import type { Project } from "@/data/projects";
import { PROJECT_ART } from "@/data/project-art";

type Props = {
  project: Project;
  priority?: boolean;
  /**
   * "contain" shows the whole preview with nothing cut off, for a frame that
   * already has the preview's own 640x384 shape. "cover" fills a frame of any
   * other shape and crops to do it.
   */
  fit?: "cover" | "contain";
};

/** Shows the real screenshot if one is set, otherwise the drawn preview. */
export function ProjectPreview({ project, priority, fit = "cover" }: Props) {
  const contain = fit === "contain";

  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`Screenshot of ${project.name}`}
        fill
        priority={priority}
        sizes="(max-width: 860px) 100vw, 1100px"
        className={contain ? "object-contain" : "object-cover object-top"}
      />
    );
  }
  return (
    <svg
      viewBox="0 0 640 384"
      preserveAspectRatio={contain ? "xMidYMid meet" : "xMidYMid slice"}
      role="img"
      aria-label={`Preview of ${project.name}`}
      className="absolute inset-0 size-full"
      dangerouslySetInnerHTML={{ __html: PROJECT_ART[project.art ?? ""] ?? "" }}
    />
  );
}
