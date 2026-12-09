import { ReactNode } from 'react';

interface ChapterHeaderProps {
  number: string;
  eyebrow: string;
  title: string;
  subtitle: string;
}

export function ChapterHeader({ number, eyebrow, title, subtitle }: ChapterHeaderProps) {
  return (
    <header className="mb-6">
      <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D90429]">
        {number} · {eyebrow}
      </div>
      <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B0C0E] sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15]">
        {title}
      </h1>
      <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
        {subtitle}
      </p>
    </header>
  );
}

interface ChapterTakeawayProps {
  label?: string;
  children: ReactNode;
}

export function ChapterTakeaway({ label = 'Takeaway', children }: ChapterTakeawayProps) {
  return (
    <div className="mt-6 rounded-xl border border-[#D90429]/20 bg-[#D90429]/[0.04] p-4 sm:p-5">
      <div className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#D90429]">
        {label}
      </div>
      <div className="mt-1.5 text-sm leading-relaxed text-[#0B0C0E]">{children}</div>
    </div>
  );
}
