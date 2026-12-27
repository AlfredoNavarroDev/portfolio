import Image from "next/image";
import type { Project } from "@/lib/i18n/types";

interface ProjectCardLabels {
  demoLabel: string;
  repoLabel: string;
  requestDemoLabel: string;
  privateLabel: string;
}

interface ProjectCardProps {
  project: Project;
  labels: ProjectCardLabels;
}

export function ProjectCard({ project, labels }: ProjectCardProps) {
  const cover = project.images[0];

  return (
    <article className="project-card flex flex-col overflow-hidden rounded-base border border-border bg-surface">
      {cover ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          width={800}
          height={500}
          className="h-48 w-full object-cover object-top"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-48 w-full items-center justify-center bg-bg font-mono text-xs uppercase tracking-wide text-text-secondary"
        >
          {labels.privateLabel}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-xl">{project.name}</h3>
        <p className="max-w-[65ch] text-sm text-text-secondary">
          {project.description}
        </p>
        <ul className="flex flex-wrap gap-2 font-mono text-xs text-text-secondary">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-base border border-border px-2 py-1">
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {project.isPrivate ? (
            <a
              href="#contacto"
              className="inline-flex min-h-[44px] items-center rounded-base bg-accent px-4 text-sm text-accent-contrast transition-transform duration-150 ease-out active:scale-[0.97]"
            >
              {labels.requestDemoLabel}
            </a>
          ) : (
            <>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-base bg-accent px-4 text-sm text-accent-contrast transition-transform duration-150 ease-out active:scale-[0.97]"
                >
                  {labels.demoLabel}
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-base border border-border px-4 text-sm transition-transform duration-150 ease-out active:scale-[0.97]"
                >
                  {labels.repoLabel}
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
