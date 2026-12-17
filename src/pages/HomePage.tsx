import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { itcC506Course } from '../data/itcC506';
import { SectionDivider } from '../components/ui/SectionDivider';
import { ProjectCard } from '../components/ui/ProjectCard';

export function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="space-y-14">
      {/* Hero section inspired by Bryl Lim's monochrome developer portfolio */}
      <section
        aria-label="Introduction"
        className="grid items-center gap-8 pt-2 sm:grid-cols-[210px_1fr] sm:gap-10"
      >
        <div className="mx-auto w-44 sm:mx-0 sm:w-full">
          <div className="overflow-hidden rounded-sm border border-zinc-800/70 bg-[#0d0d0f]">
            <img
              src={profile.profileImage}
              alt={profile.profileImageAlt}
              className="aspect-square w-full object-cover object-top"
            />
          </div>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
            {profile.headline}
          </p>
          <h1 className="mt-2 font-mono text-3xl font-medium tracking-tight text-zinc-100 sm:text-4xl">
            {profile.fullName}
          </h1>

          <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-zinc-400">
            {profile.heroBio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div
            aria-label="Social and academic links"
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs"
          >
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Hairline-divided 4-column academic & leadership overview strip */}
      <section aria-label="Academic overview">
        <div className="grid grid-cols-1 divide-y divide-zinc-800/80 border-y border-zinc-800/80 sm:grid-cols-2 sm:divide-y-0 md:grid-cols-4 md:divide-x">
          {profile.highlights.map((item) => (
            <div
              key={item.label}
              className="py-5 sm:px-4 md:first:pl-0 md:last:pr-0"
            >
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">
                {item.label}
              </p>
              <p className="mt-1.5 font-mono text-base font-medium text-zinc-100">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">{item.detail}</p>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="bg-dot-subtle mt-4 h-6 w-full opacity-60" />
      </section>

      {/* Featured ITC-C506 Course Highlight */}
      <section aria-label="Featured course highlight">
        <SectionDivider label="Featured Course" meta="Exercise #WW-P1" />
        <div className="rounded-sm border border-zinc-800 bg-[#0d0d0f] p-6 transition-colors hover:border-zinc-700">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="rounded-sm bg-zinc-100 px-1.5 py-0.5 font-medium text-zinc-950">
              ITC-C506
            </span>
            <span className="uppercase tracking-[0.12em] text-zinc-400">
              Predictive Modeling · Course Hub
            </span>
          </div>

          <h2 className="mt-3 font-mono text-lg font-medium text-zinc-100">
            {itcC506Course.article.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Explore my dedicated ITC-C506 workspace containing course objectives, syllabus
            modules, laboratory records, reflections, artifacts, and my research synthesis on
            real-time predictive modeling and operational resilience.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-5 font-mono text-xs">
            <Link
              to="/itc-c506"
              className="inline-flex items-center gap-1.5 text-zinc-100 transition-colors hover:text-white"
            >
              <BookOpen size={14} strokeWidth={1.6} aria-hidden="true" />
              <span>Open ITC-C506 Course Page</span>
              <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <Link
              to="/itc-c506#article"
              className="inline-flex items-center gap-1 text-zinc-400 transition-colors hover:text-white"
            >
              <span>Read 2026 Research Article</span>
              <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects & Artifacts */}
      <section aria-label="Featured work">
        <div className="mb-6 flex items-baseline justify-between border-b border-zinc-800/80 pb-2.5">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-300">
            Featured Work
          </h2>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-white"
          >
            <span>all projects</span>
            <ArrowRight size={12} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-4">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
