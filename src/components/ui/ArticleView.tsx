import { ArrowUpRight } from 'lucide-react';
import { itcC506Course } from '../../data/itcC506';

export function ArticleView() {
  const { article } = itcC506Course;

  const wordCount = article.sections
    .flatMap((section) => [
      ...(section.heading ? [section.heading] : []),
      ...section.paragraphs,
    ])
    .join(' ')
    .trim()
    .split(/\s+/).length;

  return (
    <article
      aria-labelledby="itc-article-title"
      className="rounded-sm border border-zinc-800/80 bg-[#0d0d0f] p-6 sm:p-8"
    >
      <header className="border-b border-zinc-800/80 pb-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500">
          <span className="text-zinc-300">Featured Course Article</span>
          <span aria-hidden="true">·</span>
          <span>{article.readingTime}</span>
          <span aria-hidden="true">·</span>
          <span>{wordCount} words</span>
        </div>

        <h2
          id="itc-article-title"
          className="mt-3 font-mono text-xl font-medium leading-snug tracking-tight text-zinc-100 sm:text-2xl"
        >
          {article.title}
        </h2>

        <p className="mt-3 font-mono text-xs text-zinc-400">
          By {article.author} · {article.course} · {article.date}
        </p>
      </header>

      <div className="article-prose mt-7">
        {article.sections.map((section, idx) => (
          <section key={section.heading ?? `intro-${idx}`}>
            {section.heading && <h3>{section.heading}</h3>}
            {section.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>

      <section
        aria-labelledby="itc-article-references"
        className="mt-10 border-t border-zinc-800/80 pt-6"
      >
        <h3
          id="itc-article-references"
          className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-300"
        >
          References (2022–2025 Verified Sources)
        </h3>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-400">
          {article.references.map((ref, idx) => (
            <li key={ref.doiUrl} className="pl-1">
              <span className="mr-2 font-mono text-xs text-zinc-500">[{idx + 1}]</span>
              <span>{ref.citation} </span>
              <a
                href={ref.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-mono text-xs text-zinc-200 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-white hover:decoration-zinc-400"
              >
                <span>{ref.doiUrl}</span>
                <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
