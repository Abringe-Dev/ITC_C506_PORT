import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, FileText } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionDivider } from '../components/ui/SectionDivider';
import { ArticleView } from '../components/ui/ArticleView';
import {
  itcC506Course,
  academicTerms,
  type AcademicTerm,
} from '../data/itcC506';

const jumpLinks = [
  { href: '#overview', label: 'Overview' },
  { href: '#objectives', label: 'Objectives' },
  { href: '#materials', label: 'Materials' },
  { href: '#activities', label: 'Prelim / Midterm / Final' },
  { href: '#applications', label: 'Applications' },
  { href: '#reflections', label: 'Reflections' },
  { href: '#artifacts', label: 'Artifacts' },
  { href: '#article', label: '2026 Article' },
];

function StatusBadge({ status }: { status: string }) {
  const isDone = status === 'Completed' || status === 'Available';
  const isActive = status === 'In Progress';

  return (
    <span
      className={[
        'inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10.5px]',
        isDone
          ? 'border-zinc-600 bg-zinc-900 text-zinc-200'
          : isActive
            ? 'border-zinc-700 bg-zinc-950 text-zinc-300'
            : 'border-zinc-800/80 bg-transparent text-zinc-500',
      ].join(' ')}
    >
      {isDone ? (
        <CheckCircle2 size={11} strokeWidth={1.7} aria-hidden="true" />
      ) : (
        <Clock size={11} strokeWidth={1.7} aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}

export function ItcC506Page() {
  const [selectedTerm, setSelectedTerm] = useState<'All' | AcademicTerm>('All');

  const visibleTerms =
    selectedTerm === 'All'
      ? academicTerms
      : academicTerms.filter((t) => t.id === selectedTerm);

  return (
    <div>
      <PageHeader
        eyebrow={`${itcC506Course.code} · ${itcC506Course.exerciseRef}`}
        title={`${itcC506Course.code}: ${itcC506Course.title}`}
        description={itcC506Course.institution}
      />

      {/* Compact in-page navigation for quick section lookup */}
      <nav
        aria-label="ITC-C506 section navigation"
        className="mb-12 flex flex-wrap gap-2 rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-3"
      >
        {jumpLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-sm px-2.5 py-1 font-mono text-xs text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-100"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="space-y-14">
        {/* Course Introduction */}
        <section aria-label="Course Introduction">
          <SectionDivider id="overview" label="Course Introduction" meta={itcC506Course.code} />
          <p className="text-[15px] leading-relaxed text-zinc-300">
            {itcC506Course.introduction}
          </p>
        </section>

        {/* Course Learning Objectives */}
        <section aria-label="Course Learning Objectives">
          <SectionDivider id="objectives" label="Course Learning Objectives" />
          <ol className="space-y-3">
            {itcC506Course.objectives.map((objective, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm leading-relaxed text-zinc-400"
              >
                <span className="mt-0.5 font-mono text-xs text-zinc-500">
                  0{idx + 1}
                </span>
                <span>{objective}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Learning Materials & Syllabus Topics */}
        <section aria-label="Learning Materials and Topics">
          <SectionDivider
            id="materials"
            label="Learning Materials & Topics"
            meta={`${itcC506Course.modules.length} Modules`}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {itcC506Course.modules.map((mod) => (
              <div
                key={mod.code}
                className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-zinc-500">{mod.code}</span>
                  <StatusBadge status={mod.status} />
                </div>
                <h3 className="mt-2 font-mono text-sm font-medium text-zinc-100">
                  {mod.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-zinc-400">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-zinc-600">
                        —
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Activities & Laboratory Exercises organized by Term */}
        <section aria-label="Academic Activities and Laboratory Exercises by Term">
          <SectionDivider
            id="activities"
            label="Academic Activities & Laboratory Exercises"
            meta="Prelim · Midterm · Final Term"
          />

          {/* Term Filter Tabs */}
          <div
            role="group"
            aria-label="Filter activities by academic term"
            className="mb-6 flex flex-wrap gap-2"
          >
            {(['All', 'Prelim', 'Midterm', 'Final'] as const).map((term) => {
              const active = selectedTerm === term;
              const label =
                term === 'All'
                  ? 'All Terms'
                  : term === 'Midterm'
                    ? 'Midterm'
                    : `${term} Term`;

              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSelectedTerm(term)}
                  aria-pressed={active}
                  className={[
                    'rounded-sm border px-3 py-1.5 font-mono text-xs transition-colors',
                    active
                      ? 'border-zinc-500 bg-zinc-900 text-zinc-100'
                      : 'border-zinc-800/80 bg-transparent text-zinc-400 hover:border-zinc-700 hover:text-zinc-200',
                  ].join(' ')}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="space-y-6">
            {visibleTerms.map((termMeta) => {
              const termActivities = itcC506Course.activities.filter(
                (activity) => activity.term === termMeta.id
              );

              return (
                <div
                  key={termMeta.id}
                  id={`term-${termMeta.id.toLowerCase()}`}
                  className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-800/80 pb-3">
                    <div>
                      <h3 className="font-mono text-sm font-medium text-zinc-100">
                        {termMeta.label}
                      </h3>
                      <p className="mt-0.5 text-xs text-zinc-500">{termMeta.focus}</p>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {termActivities.length}{' '}
                      {termActivities.length === 1 ? 'record' : 'records'}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {termActivities.map((activity) => (
                      <div
                        key={activity.id}
                        className="rounded-sm border border-zinc-800/70 bg-[#0a0a0a] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 font-mono text-xs">
                            <span className="text-zinc-200">{activity.code}</span>
                            <span aria-hidden="true" className="text-zinc-700">
                              ·
                            </span>
                            <span className="text-zinc-500">{activity.date}</span>
                          </div>
                          <StatusBadge status={activity.status} />
                        </div>

                        <h4 className="mt-2 font-mono text-sm font-medium text-zinc-100">
                          {activity.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                          {activity.summary}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          {activity.deliverable && (
                            <p className="font-mono text-[11px] text-zinc-500">
                              Deliverable:{' '}
                              <span className="text-zinc-300">{activity.deliverable}</span>
                            </p>
                          )}
                          {activity.link && (
                            <a
                              href={activity.link}
                              className="font-mono text-xs text-zinc-300 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-white"
                            >
                              view deliverable
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Predictive Modeling Projects & Practical Applications */}
        <section aria-label="Predictive Modeling Projects and Practical Applications">
          <SectionDivider
            id="applications"
            label="Predictive Modeling Projects & Practical Applications"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {itcC506Course.practicalApplications.map((app) => (
              <div
                key={app.title}
                className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5"
              >
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">
                  {app.scope}
                </p>
                <h3 className="mt-1.5 font-mono text-sm font-medium text-zinc-100">
                  {app.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {app.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Reflections & Learning Insights */}
        <section aria-label="Reflections and Learning Insights">
          <SectionDivider id="reflections" label="Reflections & Learning Insights" />
          <div className="space-y-4">
            {itcC506Course.reflections.map((entry) => (
              <blockquote
                key={entry.id}
                className="rounded-sm border-l-2 border-zinc-600 bg-[#0d0d0f] px-5 py-4"
              >
                <p className="font-mono text-[11px] text-zinc-500">{entry.date}</p>
                <h3 className="mt-1 font-mono text-sm font-medium text-zinc-100">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {entry.content}
                </p>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Academic Artifacts */}
        <section aria-label="Academic Artifacts">
          <SectionDivider
            id="artifacts"
            label="Academic Artifacts"
            meta="Linkable Records"
          />
          <div className="divide-y divide-zinc-800/80 rounded-sm border border-zinc-800/80 bg-[#0d0d0f]">
            {itcC506Course.artifacts.map((artifact) => (
              <div
                key={artifact.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <FileText
                    size={16}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-zinc-500"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-zinc-500">
                      <span className="text-zinc-300">{artifact.type}</span>
                      <span aria-hidden="true">·</span>
                      <span>{artifact.date}</span>
                    </div>
                    <h3 className="mt-0.5 font-mono text-sm text-zinc-100">
                      {artifact.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {artifact.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3 pl-7 sm:pl-0">
                  {artifact.href ? (
                    artifact.href.startsWith('#') ? (
                      <a
                        href={artifact.href}
                        className="inline-flex items-center gap-1 rounded-sm border border-zinc-700 px-2.5 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                      >
                        <span>read</span>
                      </a>
                    ) : (
                      <a
                        href={artifact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-sm border border-zinc-700 px-2.5 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                      >
                        <span>open</span>
                        <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
                      </a>
                    )
                  ) : (
                    <StatusBadge status={artifact.status} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dedicated Research Article Subsection */}
        <section aria-label="Featured Research Article">
          <SectionDivider
            id="article"
            label="Required Research Article"
            meta="800–1,200 Words · Verified 2022–2025 Sources"
          />
          <ArticleView />
        </section>
      </div>
    </div>
  );
}
