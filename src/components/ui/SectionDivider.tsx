interface SectionDividerProps {
  id?: string;
  label: string;
  meta?: string;
}

export function SectionDivider({ id, label, meta }: SectionDividerProps) {
  return (
    <div
      id={id}
      className="mb-6 flex scroll-mt-20 items-baseline justify-between border-b border-zinc-800/80 pb-2.5"
    >
      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-300">
        {label}
      </h2>
      {meta && <span className="font-mono text-[11px] text-zinc-500">{meta}</span>}
    </div>
  );
}
