import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import {
  ABBOTT_DIAGNOSTIC_AREAS,
  AuditStatus,
  KEYWORD_UNIVERSE,
  SEMRUSH_SNAPSHOT_METRICS,
} from '../../data/proposalData';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

function StatusTextBadge({ status }: { status: AuditStatus }) {
  const styles: Record<AuditStatus, string> = {
    CRITICAL: 'bg-[#D90429]/10 text-[#D90429]',
    GAP: 'bg-amber-100 text-amber-800',
    STALE: 'bg-neutral-200 text-neutral-700',
    STRENGTH: 'bg-emerald-100 text-emerald-800',
  };
  return (
    <span className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${styles[status]}`}>
      {status}
    </span>
  );
}

export function ChapterStatusAndAudit() {
  const merchantWordsRows = KEYWORD_UNIVERSE.filter((k) => k.source === 'MerchantWords');
  const maxMw = Math.max(...merchantWordsRows.map((r) => r.volumeNumeric));

  return (
    <div>
      <ChapterHeader
        number="01"
        eyebrow="Current Status & Diagnostic Audit"
        title="Third-party sites own the SERP while Abbott’s page is blocked by noindex."
        subtitle="Audit snapshot of Abbott’s current Limcee landing page, Semrush India keyword baseline, and Amazon India MerchantWords demand."
      />

      {/* Critical Blocker Banner */}
      <div className="rounded-xl border border-[#D90429]/30 bg-white p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D90429]/10 text-[#D90429]">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#D90429]">
              Critical Indexability Finding · Snapshot 17 Nov 2026
            </div>
            <p className="mt-1 text-sm font-semibold text-[#0B0C0E]">
              <code className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-[#0B0C0E]">
                in.medicines.abbott/?p=161365
              </code>{' '}
              carries meta robots <code className="rounded bg-[#D90429]/10 px-1.5 py-0.5 font-mono text-xs font-bold text-[#D90429]">noindex, follow</code>.
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
              While <span className="font-mono">robots.txt</span> allows Googlebot, GPTBot, ClaudeBot, PerplexityBot,
              and Google-Extended, the page-level <span className="font-mono">noindex</span> directive tells Google not
              to index the page. It also spans ~500–600 words with only 5 bold-text FAQs, one variant (Tangy Orange),
              and two Buy Now buttons routing exclusively to Amazon India.
            </p>
          </div>
        </div>
      </div>

      {/* SEMrush Baseline Snapshot */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-100 pb-3">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            SEMrush India Baseline Snapshot (Dec 2026 View)
          </h2>
          <span className="font-mono text-[11px] text-neutral-500">
            Baseline estimate · Not guaranteed clicks
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {SEMRUSH_SNAPSHOT_METRICS.map((item) => (
            <div
              key={item.metric}
              className="rounded-lg border border-neutral-200/80 bg-[#F7F8FA] p-3"
            >
              <div className="text-[11px] font-semibold text-neutral-500">{item.metric}</div>
              <div className="mt-0.5 font-display text-base font-bold text-[#0B0C0E] tabular-nums">
                {item.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-neutral-600">{item.reading}</div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-start gap-2 rounded-lg bg-neutral-100 p-2.5 text-[11px] text-neutral-600">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-500" aria-hidden="true" />
          <span>
            578.6K is the aggregate across all 905 supplied ideas. Individual keyword rows (135.0K + 60.5K + 49.5K +
            33.1K...) must not be summed on top of 578.6K.
          </span>
        </div>
      </section>

      {/* MerchantWords Amazon India Demand */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-100 pb-3">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Amazon India Purchase Intent (MerchantWords Estimates)
          </h2>
          <span className="font-mono text-[11px] text-neutral-500">
            Searches / month
          </span>
        </div>
        <div className="mt-4 space-y-3">
          {merchantWordsRows.map((row) => {
            const pct = Math.round((row.volumeNumeric / maxMw) * 100);
            return (
              <div key={row.keyword} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0B0C0E]">{row.keyword}</span>
                  <span className="shrink-0 font-mono font-bold text-[#D90429] tabular-nums">
                    {row.volume}/mo
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full bg-[#0B0C0E]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8-Point Owned Page vs Ecosystem Audit */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            8-Point Owned Page vs. Ecosystem Audit
          </h2>
          <span className="font-mono text-[11px] text-neutral-500">
            1 Critical · 5 Gaps · 2 Strengths
          </span>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="space-y-2.5 md:hidden">
          {ABBOTT_DIAGNOSTIC_AREAS.map((row) => (
            <div
              key={row.area}
              className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#0B0C0E]">{row.area}</span>
                <StatusTextBadge status={row.status} />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-700">{row.finding}</p>
              <p className="mt-1.5 text-[11px] font-medium text-neutral-500">
                Impact: {row.impact}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-2.5 pr-4">Area</th>
                <th className="py-2.5 pr-4">Audit Finding</th>
                <th className="py-2.5 pr-4">Why It Matters</th>
                <th className="py-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {ABBOTT_DIAGNOSTIC_AREAS.map((row) => (
                <tr key={row.area} className="align-top">
                  <td className="py-3 pr-4 font-semibold text-[#0B0C0E] whitespace-nowrap">
                    {row.area}
                  </td>
                  <td className="py-3 pr-4 leading-relaxed text-neutral-700">{row.finding}</td>
                  <td className="py-3 pr-4 leading-relaxed text-neutral-500">{row.impact}</td>
                  <td className="py-3 text-right whitespace-nowrap">
                    <StatusTextBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ChapterTakeaway>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D90429]" aria-hidden="true" />
          <span>
            Removing <span className="font-mono font-semibold">noindex</span> in Month 1 and transforming the page into
            a canonical Master Fact Sheet + Limcee Hub is a zero-audience, high-leverage unlock before off-page scale.
          </span>
        </div>
      </ChapterTakeaway>
    </div>
  );
}
