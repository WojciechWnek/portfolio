import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { LinkPreview } from "../ui/link-preview";

export type ProjectsEntry = {
  projects: ProjectEntry[];
};

export type ProjectEntry = {
  title: string;
  technologies: string[];
  description: string;
  link?: string;
};

const Projects = ({ projects }: ProjectsEntry) => {
  return (
    <ul className="mt-12 border-b">
      {projects.map((project) => (
        <li
          key={project.title}
          id={project.title.toLowerCase()}
          className="scroll-mt-16 border-t py-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <h4 className="display text-2xl md:text-3xl">{project.title}</h4>
            {!!project.link && (
              <LinkPreview
                url={project.link}
                className="hover:bg-primary hover:text-primary-foreground dark:hover:text-primary-foreground border-primary flex min-h-11 items-center gap-1.5 rounded-md border px-4 font-medium transition-colors"
              >
                Read more
                <span className="sr-only"> about {project.title}</span>
                <ArrowUpRight aria-hidden className="size-4" />
              </LinkPreview>
            )}
          </div>
          <p className="mt-4 max-w-[68ch] leading-relaxed md:text-lg md:leading-relaxed">
            {project.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-4">
            {project.technologies.map((item) => (
              <li key={item}>
                <Image
                  width={28}
                  height={28}
                  src={`/${item}.svg`}
                  alt={item}
                  title={item}
                  className="size-7 object-contain"
                />
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
};

export default Projects;
