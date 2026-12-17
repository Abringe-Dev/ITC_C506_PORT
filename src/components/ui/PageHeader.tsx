interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="mb-10 border-b border-zinc-800/80 pb-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
        {eyebrow}
      </p>
      <h1 className="mt-2 font-mono text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
        {description}
      </p>
    </header>
  );
}
