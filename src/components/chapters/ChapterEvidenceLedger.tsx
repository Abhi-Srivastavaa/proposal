import { useState } from 'react';
import { AlertCircle, ExternalLink } from 'lucide-react';
import { LIMITATIONS_NOTES, VERIFIED_SOURCE_LEDGER } from '../../data/proposalData';
import { ChapterHeader } from './ChapterHeader';

export function ChapterEvidenceLedger() {
  const categories = ['ALL', ...Array.from(new Set(VERIFIED_SOURCE_LEDGER.map((s) => s.category)))];
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const visibleSources = VERIFIED_SOURCE_LEDGER.filter(
    (s) => selectedCategory === 'ALL' || s.category === selectedCategory
  );

  return (
    <div>
      <ChapterHeader
        number="R1"
        eyebrow="Research Appendix · Audited References"
        title="20 Verified Source URLs & Audit Methodology Caveats."
        subtitle="Complete ledger of live owned, regulatory, competitor, pharmacy, quick-commerce, and published industry research URLs cited across this proposal."
      />

      {/* Category Filter */}
      <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Verified URL Ledger ({visibleSources.length} of {VERIFIED_SOURCE_LEDGER.length})
          </h2>
          <span className="font-mono text-[11px] text-neutral-500">Snapshot: Nov–Dec 2026</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[34px] whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B0C0E] text-white'
                    : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-4 divide-y divide-neutral-100">
          {visibleSources.map((src, idx) => (
            <div
              key={src.url}
              className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#D90429] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-bold text-[#0B0C0E]">{src.label}</span>
                  <span className="rounded bg-[#F7F8FA] px-2 py-0.5 font-mono text-[10px] text-neutral-600">
                    {src.category}
                  </span>
                </div>
                <div className="mt-0.5 break-all font-mono text-[11px] text-neutral-500">
                  {src.url}
                </div>
              </div>
              <a
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1 self-start rounded-lg border border-neutral-200 bg-[#F7F8FA] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0B0C0E] hover:bg-neutral-100 sm:self-center"
              >
                Open <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Methodology Limitations & Dependencies */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-[#D90429]" aria-hidden="true" />
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Important Methodology Limits &amp; Client Dependencies
          </h2>
        </div>
        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-neutral-700">
          {LIMITATIONS_NOTES.map((note) => (
            <li key={note} className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3">
              {note}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
