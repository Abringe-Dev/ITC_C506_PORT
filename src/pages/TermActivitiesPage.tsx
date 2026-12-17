import { ArrowUpRight, FolderOpen } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionDivider } from '../components/ui/SectionDivider';
import { termPages, type TermKey } from '../data/termActivities';

export function TermActivitiesPage({ termKey }: { termKey: TermKey }) {
  const page = termPages[termKey];

  return (
    <div>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
      />

      <section aria-label={`${page.title} activities`}>
        <SectionDivider
          label="Activities & Academic Outputs"
          meta={
            page.activities.length === 0
              ? '0 records'
              : `${page.activities.length} ${page.activities.length === 1 ? 'record' : 'records'}`
          }
        />

        {page.activities.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-sm border border-zinc-800/80 bg-[#0d0d0f] px-6 py-16 text-center">
            <FolderOpen
              size={22}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-zinc-600"
            />
            <p className="mt-3 font-mono text-sm text-zinc-300">
              No activities uploaded yet.
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-zinc-500">
              Completed activities, laboratory exercises, assignments, and projects for{' '}
              {page.title} will be documented here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {page.activities.map((activity) => (
              <article
                key={activity.id}
                className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5 transition-colors duration-150 hover:border-zinc-700"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-300">{activity.type}</span>
                    {activity.code && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{activity.code}</span>
                      </>
                    )}
                  </div>
                  <span>{activity.date}</span>
                </div>

                <h3 className="mt-2 font-mono text-base font-medium text-zinc-100">
                  {activity.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {activity.summary}
                </p>

                {activity.technologies && activity.technologies.length > 0 && (
                  <ul
                    aria-label="Technologies used"
                    className="mt-4 flex flex-wrap gap-1.5"
                  >
                    {activity.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-sm border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                {activity.linkUrl && (
                  <div className="mt-4 pt-1 font-mono text-xs">
                    <a
                      href={activity.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                    >
                      <span>{activity.linkLabel ?? 'view output'}</span>
                      <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
