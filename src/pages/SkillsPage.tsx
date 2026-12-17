import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionDivider } from '../components/ui/SectionDivider';
import { skillGroups, certifications, type CertificationItem } from '../data/skills';

export function SkillsPage() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCert]);

  return (
    <div>
      <PageHeader
        eyebrow="Competencies & Credentials"
        title="Skills & Certifications"
        description="Compact overview of technical competencies, tools, and industry-recognized certifications earned alongside BSIT coursework."
      />

      <div className="space-y-12">
        {/* Technical Skills — compact visual groupings without arbitrary progress bars */}
        <section aria-label="Technical Skills">
          <SectionDivider label="Technical Skills" meta="Grouped Stack" />
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-300">
                  {group.category}
                </h3>
                <ul className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-sm border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications & Technical Training with Certificate Previews */}
        <section aria-label="Certifications and Technical Training">
          <SectionDivider
            label="Certifications & Training"
            meta={`${certifications.length} Credentials`}
          />
          <div className="space-y-4">
            {certifications.map((cert) => (
              <article
                key={cert.title}
                className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5 transition-colors duration-150 hover:border-zinc-700"
              >
                <div className="grid gap-5 sm:grid-cols-[200px_1fr] sm:items-start">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    aria-label={`View full certificate for ${cert.title}`}
                    className="group relative overflow-hidden rounded-sm border border-zinc-800/80 bg-zinc-950 text-left transition-colors hover:border-zinc-600"
                  >
                    <img
                      src={cert.image}
                      alt={cert.imageAlt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-sm border border-zinc-700/80 bg-zinc-950/85 px-2 py-0.5 font-mono text-[10px] text-zinc-200 opacity-90 transition-opacity group-hover:opacity-100">
                      <Maximize2 size={10} strokeWidth={1.6} aria-hidden="true" />
                      <span>view</span>
                    </span>
                  </button>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-mono text-sm font-medium text-zinc-100">
                        {cert.title}
                      </h3>
                      <span className="rounded-sm border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[10.5px] text-zinc-400">
                        {cert.credentialType}
                      </span>
                    </div>

                    <p className="mt-1 font-mono text-xs text-zinc-500">
                      {cert.issuer} · {cert.dateAwarded}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {cert.focus}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Accessible click-to-enlarge certificate preview modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setActiveCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-sm border border-zinc-700 bg-[#0d0d0f]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-800 px-4 py-3">
              <div className="min-w-0">
                <h2
                  id="cert-modal-title"
                  className="truncate font-mono text-sm font-medium text-zinc-100"
                >
                  {activeCert.title}
                </h2>
                <p className="truncate font-mono text-[11px] text-zinc-400">
                  {activeCert.issuer} · {activeCert.dateAwarded}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <X size={16} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
            <div className="bg-zinc-950 p-3 sm:p-4">
              <img
                src={activeCert.image}
                alt={activeCert.imageAlt}
                className="mx-auto max-h-[75vh] w-auto rounded-sm object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
