import { useState } from 'react';
import {
  ANSWER_ENGINE_FRAMEWORK,
  CASE_STUDY_BRANDS,
  MARKET_SHIFT_STATS,
  OTTERLY_EMARKETER_RESEARCH,
} from '../../data/proposalData';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

export function ChapterProofAndShift() {
  const [activeCaseId, setActiveCaseId] = useState<'electra' | 'fruition' | 'portfolio'>('electra');
  const activeCase = CASE_STUDY_BRANDS.find((c) => c.id === activeCaseId) ?? CASE_STUDY_BRANDS[0];
  const maxBar = Math.max(...activeCase.bars.map((b) => b.value), 1);

  return (
    <div>
      <ChapterHeader
        number="03"
        eyebrow="Market Search Shift & Zapack Proof"
        title="60.7% of health searches trigger AI Overviews — and Zapack’s organic methodology already doubles qualified demand."
        subtitle="Industry AEO/GEO health benchmarks paired with audited multi-brand performance led by Zapack’s Search Console & GA4 case studies."
      />

      {/* Industry Search Shift Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {MARKET_SHIFT_STATS.map((stat) => (
          <div
            key={stat.id}
            className="rounded-xl border border-neutral-200 bg-white p-4"
          >
            <div className="font-display text-2xl font-extrabold text-[#D90429] tabular-nums">
              {stat.metric}
            </div>
            <div className="mt-1 text-xs font-bold text-[#0B0C0E]">{stat.label}</div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-600">{stat.context}</p>
            <div className="mt-2 font-mono text-[10px] text-neutral-400">{stat.source}</div>
          </div>
        ))}
      </div>

      {/* Pharma AI Source Share Breakdown (OtterlyAI + EMARKETER) */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#0B0C0E]">
          Where AI Engines Pull Pharma Answers (Published Research)
        </h2>
        <p className="mt-1 text-xs text-neutral-500">
          Top 50 AI-cited pharma source breakdown (komm.passion via OtterlyAI):
        </p>

        {/* Horizontal Split Bar */}
        <div className="mt-3 flex h-8 w-full overflow-hidden rounded-lg font-mono text-[11px] font-bold text-white">
          <div
            className="flex items-center justify-center bg-[#D90429] px-1 tabular-nums"
            style={{ width: '31%' }}
          >
            31% Pharmacy
          </div>
          <div
            className="flex items-center justify-center bg-[#0B0C0E] px-1 tabular-nums"
            style={{ width: '27%' }}
          >
            27% Portals
          </div>
          <div
            className="flex items-center justify-center bg-neutral-600 px-1 tabular-nums"
            style={{ width: '22%' }}
          >
            22% Regulators
          </div>
          <div
            className="flex items-center justify-center bg-neutral-300 px-1 text-neutral-800 tabular-nums"
            style={{ width: '20%' }}
          >
            20% Other
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {OTTERLY_EMARKETER_RESEARCH.map((item) => (
            <div key={item.source} className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3.5">
              <div className="font-mono text-[11px] font-bold text-[#0B0C0E]">{item.source}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-700">{item.finding}</p>
              <div className="mt-2 font-mono text-[10px] text-neutral-500">Caveat: {item.caveat}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Case Study Proof Switcher */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-neutral-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D90429]">
              Audited Agency Proof of Performance
            </div>
            <h2 className="mt-0.5 font-display text-lg font-bold text-[#0B0C0E]">
              Client Growth Across Industrial, Local Retail &amp; Cosmetics
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Proof of Performance Case Studies"
            className="flex flex-wrap gap-1.5"
          >
            {CASE_STUDY_BRANDS.map((brand) => {
              const selected = brand.id === activeCaseId;
              return (
                <button
                  key={brand.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCaseId(brand.id)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0B0C0E] text-white'
                      : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {brand.brandName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-[#0B0C0E]">
                {activeCase.brandName} — <span className="text-[#D90429]">{activeCase.headlineStat}</span>
              </h3>
              <p className="text-xs text-neutral-500">{activeCase.locationOrDomain}</p>
            </div>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-neutral-700 sm:text-sm">
            {activeCase.headlineSummary}
          </p>

          {/* 4 KPI cards */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {activeCase.kpis.map((kpi) => (
              <div key={kpi.label} className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3">
                <div className="font-display text-xl font-extrabold text-[#0B0C0E] tabular-nums">
                  {kpi.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#D90429]">{kpi.label}</div>
                <div className="mt-0.5 text-[11px] text-neutral-500">{kpi.detail}</div>
              </div>
            ))}
          </div>

          {/* Progression Bars + Metrics Table */}
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-4">
              <div className="text-xs font-bold text-[#0B0C0E]">{activeCase.chartTitle}</div>
              <div className="mt-3 space-y-3">
                {activeCase.bars.map((bar) => {
                  const pct = Math.max(12, Math.round((bar.value / maxBar) * 100));
                  return (
                    <div key={bar.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#0B0C0E]">
                          {bar.label}{' '}
                          <span className="text-[11px] text-neutral-500">({bar.sublabel})</span>
                        </span>
                        <span className="font-mono font-bold text-[#0B0C0E] tabular-nums">
                          {bar.value.toLocaleString()} {activeCase.chartUnit}
                        </span>
                      </div>
                      <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-white">
                        <div
                          className={`h-full rounded-full ${
                            bar.highlight ? 'bg-[#D90429]' : 'bg-[#0B0C0E]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-neutral-200 p-3">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-200 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                    <th className="py-1.5 pr-2">Metric</th>
                    <th className="py-1.5 pr-2">Baseline</th>
                    <th className="py-1.5 pr-2">Mid</th>
                    <th className="py-1.5 text-right">Latest</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {activeCase.tableRows.map((row) => (
                    <tr key={row.metric}>
                      <td className="py-2 pr-2 font-medium text-[#0B0C0E]">{row.metric}</td>
                      <td className="py-2 pr-2 font-mono text-neutral-600 tabular-nums">{row.baseline}</td>
                      <td className="py-2 pr-2 font-mono text-neutral-600 tabular-nums">{row.mid}</td>
                      <td className="py-2 text-right font-mono font-bold text-[#D90429] tabular-nums">
                        {row.latest}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-3 font-mono text-[10px] text-neutral-500">{activeCase.footnote}</p>
        </div>
      </section>

      {/* 4-Step Answer Engine Framework */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-[#0B0C0E] p-4 text-white sm:p-6">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#D90429]">
          How Zapack Executes AEO + GEO
        </div>
        <h2 className="mt-1 font-display text-lg font-bold text-white">
          4-Layer Search &amp; AI Citation Architecture
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ANSWER_ENGINE_FRAMEWORK.map((item) => (
            <div key={item.step} className="rounded-xl border border-neutral-800 bg-neutral-900/80 p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#D90429]">{item.step}</span>
                <span className="font-mono text-[10px] uppercase text-neutral-400">{item.discipline}</span>
              </div>
              <div className="mt-2 font-display text-sm font-bold text-white">{item.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-neutral-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <ChapterTakeaway>
        Plain-language, FAQ-structured HTML pages dominate pharma AI citations (58% across pharmacy &amp; patient
        portals). Because AI traffic converts low as direct sessions (0.64%), the real prize is brand visibility and
        clinically safe answers across every health query.
      </ChapterTakeaway>
    </div>
  );
}
