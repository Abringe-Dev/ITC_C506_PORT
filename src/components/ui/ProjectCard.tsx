import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { MediaFrame } from './MediaFrame';
import type { ProjectItem } from '../../data/projects';

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5 transition-colors duration-150 hover:border-zinc-700">
      <div className="grid gap-5 sm:grid-cols-[200px_1fr] sm:items-start">
        <MediaFrame
          src={project.image}
          alt={project.imageAlt}
          aspectClass="aspect-[16/10]"
        />

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-zinc-500">
            <span className="text-zinc-300">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h3 className="mt-1.5 font-mono text-base font-medium text-zinc-100">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {project.summary}
          </p>

          <ul
            aria-label="Technologies used"
            className="mt-4 flex flex-wrap gap-1.5"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-sm border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center gap-4 pt-1 font-mono text-xs">
            {project.internalRoute && (
              <Link
                to={project.internalRoute}
                className="inline-flex items-center gap-1 text-zinc-200 transition-colors hover:text-white"
              >
                <span>view record</span>
                <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
              >
                <span>github</span>
                <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
              >
                <span>live demo</span>
                <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
