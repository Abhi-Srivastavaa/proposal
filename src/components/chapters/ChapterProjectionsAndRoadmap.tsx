import { useState } from 'react';
import {
  NINETY_DAY_PHASES,
  PROJECTION_METRICS,
  SCENARIO_ASSUMPTIONS,
  ScenarioKey,
  SIX_MONTH_PLAN,
} from '../../data/proposalData';
import {
  calculateEstimatedCount,
  getProjectionSeries,
} from '../../utils/strategyCalculations';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

export function ChapterProjectionsAndRoadmap() {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioKey>('base');
  const scenarioInfo = SCENARIO_ASSUMPTIONS[selectedScenario];

  return (
    <div>
      <ChapterHeader
        number="10"
        eyebrow="6-Month Projections, Scenarios & Roadmap"
        title="Removing noindex unlocks 35% Top-10 SEO coverage, 33% AEO answers & 28% GEO citations by Month 6."
        subtitle="Interactive scenario targets (Conservative, Base Case, Optimistic) across SEO, AEO & GEO, plus our 90-day sprint and 6-month master roadmap."
      />

      {/* Interactive Scenario Selector + 3 SVG Trajectory Charts */}
      <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-neutral-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D90429]">
              Interactive Scenario Simulator
            </div>
            <h2 className="mt-0.5 font-display text-base font-bold text-[#0B0C0E]">
              Month-by-Month Growth Targets (Now to Month 6)
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Projection Scenarios"
            className="flex flex-wrap gap-1.5"
          >
            {(['conservative', 'base', 'optimistic'] as const).map((key) => {
              const active = selectedScenario === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedScenario(key)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D90429] text-white'
                      : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {SCENARIO_ASSUMPTIONS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scenario Assumptions Strip */}
        <div className="mt-4 rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-display text-sm font-bold text-[#0B0C0E]">
              {scenarioInfo.label} Scenario Assumptions
            </span>
            <span className="font-mono text-[10px] text-neutral-500">
              Targets only — Search Console &amp; GA4 calibration in Month 1
            </span>
          </div>
          <p className="mt-1 text-xs text-neutral-700">{scenarioInfo.summary}</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {scenarioInfo.keyDrivers.map((driver) => (
              <span
                key={driver}
                className="rounded bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0B0C0E]"
              >
                {driver}
              </span>
            ))}
          </div>
        </div>

        {/* 3 Trajectory Panels */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {PROJECTION_METRICS.map((metric) => {
            const consSeries = getProjectionSeries(metric.key, 'conservative');
            const baseSeries = getProjectionSeries(metric.key, 'base');
            const optSeries = getProjectionSeries(metric.key, 'optimistic');
            const activeVal = metric.month6[selectedScenario];
            const activeCount = calculateEstimatedCount(activeVal, metric.totalTracked);

            const toPath = (points: typeof baseSeries) => {
              const w = 260;
              const h = 110;
              const padX = 16;
              const padY = 14;
              return points
                .map((pt, i) => {
                  const x = padX + (i / 6) * (w - padX * 2);
                  const y = h - padY - (Math.min(60, pt.value) / 60) * (h - padY * 2);
                  return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                })
                .join(' ');
            };

            const activeSeries = getProjectionSeries(metric.key, selectedScenario);
            const lastPt = activeSeries[activeSeries.length - 1];
            const lastX = 16 + (6 / 6) * (260 - 32);
            const lastY = 110 - 14 - (Math.min(60, lastPt.value) / 60) * (110 - 28);

            return (
              <div
                key={metric.key}
                className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#0B0C0E]">{metric.title}</h3>
                    <span className="shrink-0 font-mono text-lg font-extrabold text-[#D90429] tabular-nums">
                      {activeVal}%
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-neutral-500">{metric.subtitle}</p>
                </div>

                <div className="mt-3">
                  <svg
                    viewBox="0 0 260 128"
                    className="h-auto w-full"
                    role="img"
                    aria-label={`${metric.title} 6-month projection curve`}
                  >
                    {[0, 20, 40, 60].map((tick) => {
                      const y = 110 - 14 - (tick / 60) * (110 - 28);
                      return (
                        <g key={tick}>
                          <line x1="16" y1={y} x2="244" y2={y} stroke="#F3F4F6" strokeWidth="1" />
                          <text x="2" y={y + 3} fontSize="8" fill="#9CA3AF">
                            {tick}%
                          </text>
                        </g>
                      );
                    })}

                    <path
                      d={toPath(consSeries)}
                      fill="none"
                      stroke="#9CA3AF"
                      strokeWidth={selectedScenario === 'conservative' ? '2.5' : '1.25'}
                      strokeDasharray="3 3"
                    />
                    <path
                      d={toPath(baseSeries)}
                      fill="none"
                      stroke="#0B0C0E"
                      strokeWidth={selectedScenario === 'base' ? '2.5' : '1.5'}
                      opacity={selectedScenario === 'base' ? 1 : 0.4}
                    />
                    <path
                      d={toPath(optSeries)}
                      fill="none"
                      stroke="#059669"
                      strokeWidth={selectedScenario === 'optimistic' ? '2.5' : '1.25'}
                      opacity={selectedScenario === 'optimistic' ? 1 : 0.45}
                    />
                    <path
                      d={toPath(activeSeries)}
                      fill="none"
                      stroke="#D90429"
                      strokeWidth="2.5"
                    />
                    <circle cx={lastX} cy={lastY} r="4" fill="#D90429" />

                    {activeSeries.map((pt, i) => {
                      const x = 16 + (i / 6) * (260 - 32);
                      return (
                        <text
                          key={pt.label}
                          x={x}
                          y="123"
                          textAnchor="middle"
                          fontSize="8.5"
                          fill="#6B7280"
                        >
                          {pt.label}
                        </text>
                      );
                    })}
                  </svg>
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-neutral-100 pt-2 font-mono text-[11px] tabular-nums">
                  <span className="text-neutral-500">
                    M3: {metric.month3[selectedScenario]}% → M6: {activeVal}%
                  </span>
                  <span className="font-bold text-[#0B0C0E]">
                    ~{activeCount} / {metric.totalTracked}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 90-Day Phase Cards */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#0B0C0E]">
          First 90-Day Sprint Breakdown
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {NINETY_DAY_PHASES.map((phase) => (
            <div key={phase.phase} className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4">
              <div className="font-mono text-[11px] font-bold uppercase text-[#D90429]">
                {phase.phase}
              </div>
              <h3 className="mt-0.5 font-display text-sm font-bold text-[#0B0C0E]">
                {phase.title}
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs text-neutral-700">
                {phase.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D90429]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6-Month Execution Master Plan */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#0B0C0E]">
          Complete 6-Month Master Plan &amp; Content Categories
        </h2>

        {/* Mobile Stacked Cards */}
        <div className="mt-4 space-y-2.5 md:hidden">
          {SIX_MONTH_PLAN.map((row) => (
            <div key={row.month} className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#D90429]">{row.month}</span>
                <span className="text-xs font-bold text-[#0B0C0E]">{row.focus}</span>
              </div>
              <div className="mt-1 text-[11px] font-semibold text-neutral-600">{row.contentCategory}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-700">{row.actions}</p>
              <div className="mt-2 rounded bg-white p-2 font-mono text-[10px] text-neutral-600">
                Outputs: {row.tracking}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-2 pr-3">Month &amp; Focus</th>
                <th className="py-2 pr-3">Content Pillar / Category</th>
                <th className="py-2 pr-3">Execution Actions</th>
                <th className="py-2">Tracked Outputs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {SIX_MONTH_PLAN.map((row) => (
                <tr key={row.month} className="align-top">
                  <td className="py-3 pr-3 whitespace-nowrap">
                    <div className="font-mono font-bold text-[#D90429]">{row.month}</div>
                    <div className="font-bold text-[#0B0C0E]">{row.focus}</div>
                  </td>
                  <td className="py-3 pr-3 font-medium text-[#0B0C0E] max-w-[200px]">{row.contentCategory}</td>
                  <td className="py-3 pr-3 leading-relaxed text-neutral-700">{row.actions}</td>
                  <td className="py-3 text-neutral-600 max-w-[200px]">{row.tracking}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ChapterTakeaway>
        Month 6 represents mid-ramp against entrenched pharmacy competitors (1mg, PharmEasy, Apollo). Once Search Console
        is live in Month 1, impression-by-CTR modelling translates these percentage targets into exact organic visits.
      </ChapterTakeaway>
    </div>
  );
}
