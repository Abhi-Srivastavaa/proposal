import { CheckCircle2, Clock } from 'lucide-react';
import {
  MONTH1_EFFORT_SPLIT,
  MONTH1_HUB_SECTIONS,
  MONTH1_SPRINT_WEEKS,
} from '../../data/proposalData';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

const MONTH1_SCOPE_METRICS = [
  { value: '1', label: 'Master Fact Sheet', detail: '700–900w canonical source of truth' },
  { value: '4–6', label: 'Priority Pages', detail: 'Title, meta, H1–H3 & slug cleanup' },
  { value: '2 + 2', label: 'AEO + GEO Upgrades', detail: 'Question H2s + 5 FAQs + Entity fix' },
  { value: '5', label: 'Listings Audited', detail: '1mg, PharmEasy, Apollo, Netmeds, Truemeds' },
  { value: '60/30/40', label: 'Tracked Baseline', detail: '60 KWs · 30 PAA Qs · 40 AI prompts' },
];

const MONTH1_KEYWORDS = [
  { keyword: 'limcee tablet', volume: '135,000 / mo', kd: '28', target: 'Hub / Main Brand Page' },
  { keyword: 'limcee vitamin c', volume: '60,500 / mo', kd: '27', target: 'Brand + Ingredient' },
  { keyword: 'limcee tablet uses', volume: '33,100 / mo', kd: '30', target: 'Hub FAQ / Uses Guide' },
  { keyword: 'how many limcee tablet per day', volume: '3,600 / mo', kd: '20', target: 'Priority PAA & AI Answer' },
  { keyword: 'Limcee vs Celin', volume: 'Baseline Wk 1', kd: '—', target: 'Comparison Planning' },
];

export function ChapterMonth1Plan() {
  return (
    <div>
      <ChapterHeader
        number="09"
        eyebrow="Month 1 Execution Plan · ₹5,000 / Month Retainer (~20–24 hrs)"
        title="Four focused weeks to remove noindex, publish the Master Fact Sheet & capture your AI baseline."
        subtitle="Exact Month 1 deliverable breakdown, consolidated Limcee Hub architecture, Weeks 1–4 sprint schedule, and 40/15/15/15/15% effort split."
      />

      {/* Month 1 Deliverable Scope Bar */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {MONTH1_SCOPE_METRICS.map((m) => (
          <div key={m.label} className="rounded-xl border border-neutral-200 bg-white p-3.5">
            <div className="font-display text-xl font-extrabold text-[#D90429] tabular-nums">
              {m.value}
            </div>
            <div className="mt-1 text-xs font-bold text-[#0B0C0E]">{m.label}</div>
            <div className="mt-0.5 text-[11px] leading-snug text-neutral-500">{m.detail}</div>
          </div>
        ))}
      </div>

      {/* Weeks 1-4 Execution Timeline */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Month 1 Weekly Execution Plan (Weeks 1–4)
          </h2>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-neutral-500">
            <Clock className="h-3.5 w-3.5 text-[#D90429]" aria-hidden="true" />
            ~20–24 hours / month
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {MONTH1_SPRINT_WEEKS.map((wk) => (
            <div key={wk.week} className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase text-[#D90429]">
                  {wk.week}
                </span>
                <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0B0C0E]">
                  {wk.output}
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-sm font-bold text-[#0B0C0E]">
                {wk.focus}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-700">{wk.actions}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Consolidated Limcee Hub Architecture */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#0B0C0E]">
          Consolidated Limcee Hub Structure (Instead of ~25 Thin Standalone Pages)
        </h2>
        <div className="mt-4 space-y-2.5">
          {MONTH1_HUB_SECTIONS.map((sec) => (
            <div
              key={sec.section}
              className="flex flex-col justify-between gap-2 rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3.5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#0B0C0E]">{sec.section}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">{sec.action}</p>
              </div>
              <span className="shrink-0 self-start rounded bg-[#0B0C0E] px-2.5 py-1 font-mono text-[10px] font-semibold text-white sm:self-center whitespace-nowrap">
                {sec.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Priority Keywords + Effort Allocation */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            5 Priority Keywords Mapped in Month 1
          </h2>
          <div className="mt-3 divide-y divide-neutral-100">
            {MONTH1_KEYWORDS.map((kw) => (
              <div key={kw.keyword} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                <div className="min-w-0">
                  <div className="font-bold text-[#0B0C0E]">{kw.keyword}</div>
                  <div className="text-[11px] text-neutral-500">{kw.target}</div>
                </div>
                <div className="shrink-0 text-right font-mono tabular-nums">
                  <div className="font-bold text-[#D90429]">{kw.volume}</div>
                  <div className="text-[10px] text-neutral-500">KD {kw.kd}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Month 1 Effort Allocation (~20–24 hrs)
          </h2>
          <div className="mt-3 space-y-3">
            {MONTH1_EFFORT_SPLIT.map((item) => (
              <div key={item.discipline}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0B0C0E]">{item.discipline}</span>
                  <span className="font-mono font-bold text-[#D90429] tabular-nums">{item.effort}%</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div className="h-full rounded-full bg-[#0B0C0E]" style={{ width: `${item.effort}%` }} />
                </div>
                <p className="mt-1 text-[11px] text-neutral-500">{item.deliverable}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ChapterTakeaway>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D90429]" aria-hidden="true" />
          <span>
            Retainer stays tightly focused on high-leverage technical unlocks (removing <span className="font-mono">noindex</span>),
            writing 1 MLR-ready Master Fact Sheet, upgrading 2 AEO + 2 GEO sections, and delivering the 40-prompt AI benchmark.
          </span>
        </div>
      </ChapterTakeaway>
    </div>
  );
}
