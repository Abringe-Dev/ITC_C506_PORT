import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionDivider } from '../components/ui/SectionDivider';
import { aboutContent } from '../data/academic';
import { profile } from '../data/profile';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Profile · About Me"
        title="About Me"
        description={`${profile.fullName} — ${profile.yearLevel} ${profile.program} student at ${profile.university}.`}
      />

      <div className="space-y-12">
        <section aria-label="Personal and academic introduction">
          <SectionDivider label="Introduction" />
          <p className="text-[15px] leading-relaxed text-zinc-300">
            {aboutContent.intro}
          </p>
        </section>

        <section aria-label="Educational background">
          <SectionDivider label="Educational Background" meta={profile.university} />
          <p className="text-[15px] leading-relaxed text-zinc-400">
            {aboutContent.educationalBackground}
          </p>
        </section>

        <section aria-label="Academic interests and career aspirations">
          <SectionDivider label="Interests & Career Aspirations" />
          <p className="text-[15px] leading-relaxed text-zinc-400">
            {aboutContent.interestsAndAspirations}
          </p>
        </section>

        <section aria-label="Approach to learning and software development">
          <SectionDivider label="Approach to Learning & Engineering" />
          <div className="grid gap-4 sm:grid-cols-3">
            {aboutContent.learningApproach.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5"
              >
                <p className="font-mono text-[11px] text-zinc-500">0{idx + 1}</p>
                <h3 className="mt-2 font-mono text-sm font-medium text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-6 border-t border-zinc-800/80 pt-6 font-mono text-xs">
          <Link
            to="/academic-journey"
            className="inline-flex items-center gap-1.5 text-zinc-200 transition-colors hover:text-white"
          >
            <span>View Academic Journey</span>
            <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <Link
            to="/itc-c506"
            className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
          >
            <span>Explore ITC-C506</span>
            <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
