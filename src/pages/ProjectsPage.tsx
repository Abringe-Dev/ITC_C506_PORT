import { useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { ProjectCard } from '../components/ui/ProjectCard';
import { projects, type ProjectItem } from '../data/projects';

type FilterOption = 'All' | ProjectItem['category'];

const filterOptions: FilterOption[] = [
  'All',
  'Web Application',
  'Academic Research',
  'Coursework Lab',
];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageHeader
        eyebrow="Work & Outputs"
        title="Projects & Artifacts"
        description="Selected web applications, academic research outputs, and structured BSIT coursework artifacts."
      />

      {/* Minimal category filter */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filterOptions.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={[
                'rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors',
                active
                  ? 'border-zinc-500 bg-zinc-900 text-zinc-100'
                  : 'border-zinc-800/80 bg-transparent text-zinc-400 hover:border-zinc-700 hover:text-zinc-200',
              ].join(' ')}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
