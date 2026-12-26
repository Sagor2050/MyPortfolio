import type { Project } from "@/types/portfolio";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";

type ProjectCardProps = {
  project: Project;
  tone?: "teal" | "amber" | "plum" | "coral";
};

export function ProjectCard({ project, tone = "teal" }: ProjectCardProps) {
  const dates = project.start === project.end ? project.start : `${project.start} - ${project.end}`;

  return (
    <article className="group flex min-h-full flex-col rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm shadow-black/[0.03] transition hover:-translate-y-0.5 hover:border-[var(--foreground)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-[color:var(--muted)]">
            {dates}
          </p>
          <h3 className="mt-3 text-2xl font-semibold leading-tight">{project.name}</h3>
          <p className="mt-2 text-sm font-medium text-[color:var(--accent-strong)]">{project.description}</p>
        </div>
        <span aria-hidden="true" className="mt-1 size-3 shrink-0 rounded-sm bg-[var(--accent)] transition group-hover:bg-[var(--coral)]" />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <Badge key={tech} tone={tone}>
            {tech}
          </Badge>
        ))}
      </div>

      <ul className="mt-6 space-y-3 text-sm leading-6 text-[color:var(--muted)]">
        {project.highlights.map((highlight) => (
          <li className="relative pl-4 before:absolute before:left-0 before:top-2.5 before:size-1.5 before:rounded-full before:bg-[var(--accent)]" key={highlight}>
            {highlight}
          </li>
        ))}
      </ul>

      {project.demoUrl || project.repositoryUrl ? (
        <div className="mt-6 flex flex-wrap gap-2">
          {project.demoUrl ? (
            <ButtonLink href={project.demoUrl} external variant="secondary" size="sm">
              Live app
            </ButtonLink>
          ) : null}
          {project.repositoryUrl ? (
            <ButtonLink href={project.repositoryUrl} external variant="secondary" size="sm">
              GitHub
            </ButtonLink>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
