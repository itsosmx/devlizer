import Image from "next/image";
import { ExternalLink } from "lucide-react";
import TrackedLink from "@/components/blocks/tracked-link";
import { cn } from "@/lib/utils";

export interface ServiceProject {
  name: string;
  excerpt?: string;
  demoUrl?: string;
  thumbnail?: { url: string; width: number; height: number } | null;
}

interface ProjectFigureProps {
  project: ServiceProject;
  visitLabel: string;
  priority?: boolean;
  className?: string;
}

export default function ProjectFigure({ project, visitLabel, priority, className }: ProjectFigureProps) {
  return (
    <figure className={cn("space-y-4", className)}>
      {project.thumbnail && (
        <Image
          src={project.thumbnail.url}
          alt={project.name}
          width={project.thumbnail.width}
          height={project.thumbnail.height}
          preload={priority}
          sizes="(min-width: 1280px) 680px, (min-width: 1024px) 55vw, 100vw"
          className="w-full h-auto rounded-2xl border border-border"
        />
      )}
      <figcaption className="text-sm text-muted-foreground leading-relaxed max-w-[65ch]">
        {project.excerpt}
        {project.demoUrl && (
          <TrackedLink
            href={project.demoUrl}
            isExternal
            eventName="project_view"
            eventParams={{ project_name: project.name, project_url: project.demoUrl }}
            className="mt-2 flex w-fit items-center gap-1.5 py-1 font-semibold text-primary hover:underline underline-offset-4"
          >
            {visitLabel}
            <ExternalLink className="size-3.5" />
          </TrackedLink>
        )}
      </figcaption>
    </figure>
  );
}
