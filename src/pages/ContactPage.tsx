import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionDivider } from '../components/ui/SectionDivider';
import { profile } from '../data/profile';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact"
        description="Open to academic collaboration, software engineering projects, and ITC-C506 coursework inquiries."
      />

      <div className="space-y-10">
        <section aria-label="Direct contact channels">
          <SectionDivider label="Direct Channels" />

          <div className="divide-y divide-zinc-800/80 rounded-sm border border-zinc-800/80 bg-[#0d0d0f]">
            {/* Primary Email Row */}
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
                  University Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm text-zinc-100 transition-colors hover:text-white"
                >
                  <Mail size={14} strokeWidth={1.6} aria-hidden="true" className="text-zinc-500" />
                  <span>{profile.email}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex w-fit items-center gap-1.5 rounded-sm border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={1.7} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* External Profiles */}
            {profile.socials
              .filter((s) => s.external)
              .map((social) => (
                <div
                  key={social.label}
                  className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
                      {social.label}
                    </p>
                    <p className="mt-1 font-mono text-sm text-zinc-300">
                      {social.handle}
                    </p>
                  </div>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1 rounded-sm border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    <span>Visit {social.label}</span>
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              ))}
          </div>
        </section>

        <section aria-label="Academic affiliation">
          <SectionDivider label="Academic Affiliation" />
          <div className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-5 text-sm leading-relaxed text-zinc-400">
            <p className="font-mono text-xs text-zinc-200">{profile.university}</p>
            <p className="mt-1">
              {profile.program} — {profile.yearLevel}
            </p>
            <p className="mt-1 text-xs text-zinc-500">{profile.location}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
