import { Award } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionDivider } from '../components/ui/SectionDivider';
import { academicJourney } from '../data/academic';

export function AcademicJourneyPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Education & Milestones"
        title="Academic Journey"
        description="Educational background, Dean's List recognition, certification milestones, and ongoing technical development at Jose Rizal University."
      />

      {/* Highlighted Dean's List Recognition */}
      <section aria-label="Dean's List Recognition" className="mb-12">
        <div className="flex items-start gap-4 rounded-sm border border-zinc-700/80 bg-[#111113] p-5">
          <div className="mt-0.5 rounded-sm border border-zinc-700 bg-zinc-900 p-2 text-zinc-200">
            <Award size={18} strokeWidth={1.6} aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              Academic Honor · SY 2025–2026
            </p>
            <h2 className="mt-1 font-mono text-base font-medium text-zinc-100">
              Dean&apos;s List — Jose Rizal University
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Awarded Dean&apos;s List standing for School Year 2025–2026 in the Bachelor of
              Science in Information Technology (BSIT) program.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Academic timeline">
        <SectionDivider label="Timeline & Milestones" meta="BSIT · JRU" />

        <ol className="space-y-6">
          {academicJourney.map((entry) => (
            <li
              key={`${entry.period}-${entry.title}`}
              className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-zinc-300">{entry.category}</span>
                <span className="text-zinc-500">{entry.period}</span>
              </div>

              <h3 className="mt-2 font-mono text-base font-medium text-zinc-100">
                {entry.title}
              </h3>
              <p className="mt-0.5 font-mono text-xs text-zinc-500">
                {entry.institution}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {entry.description}
              </p>

              {entry.tags && entry.tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {entry.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-sm border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
