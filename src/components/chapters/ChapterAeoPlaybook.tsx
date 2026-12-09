import { Check, Minus } from 'lucide-react';
import {
  AEO_LEVERS,
  AEO_QUESTION_MATRIX,
  ANSWER_FIRST_TEMPLATE,
} from '../../data/proposalData';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

export function ChapterAeoPlaybook() {
  const totalQuestions = AEO_QUESTION_MATRIX.length;
  const abbottAnswered = AEO_QUESTION_MATRIX.filter((q) => q.abbott).length;
  const pharmeasyAnswered = AEO_QUESTION_MATRIX.filter((q) => q.pharmeasy).length;
  const apolloAnswered = AEO_QUESTION_MATRIX.filter((q) => q.apollo).length;

  return (
    <div>
      <ChapterHeader
        number="05"
        eyebrow="Major Focus · Answer Engine Optimization (AEO)"
        title="Eight levers move Google AI Overviews, Featured Snippets & PAA — we start with the four needing zero new audience."
        subtitle="Ranked AEO levers by impact, speed, and MLR load, paired with our 10-question answer gap matrix across Abbott vs 6 top portals."
      />

      {/* 7 Ranked Levers Table (Reference AEO Page Inspired in Zapack Theme) */}
      <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="border-b border-neutral-100 pb-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D90429]">
            Prioritised AEO + GEO Levers
          </div>
          <h2 className="mt-0.5 font-display text-base font-bold text-[#0B0C0E]">
            Ranked by Expected Citation Impact vs. Speed &amp; MLR Effort
          </h2>
        </div>

        {/* Mobile Stacked Lever Cards */}
        <div className="mt-3 space-y-2.5 md:hidden">
          {AEO_LEVERS.map((row) => (
            <div key={row.lever} className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3.5">
              <div className="text-xs font-bold leading-snug text-[#0B0C0E]">{row.lever}</div>
              <div className="mt-2.5 grid grid-cols-4 gap-1.5 text-center font-mono text-[10px]">
                <div className="rounded bg-white p-1.5">
                  <div className="text-neutral-400">IMPACT</div>
                  <div className={`mt-0.5 font-bold ${row.impact === 'High' ? 'text-[#D90429]' : 'text-[#0B0C0E]'}`}>
                    {row.impact}
                  </div>
                </div>
                <div className="rounded bg-white p-1.5">
                  <div className="text-neutral-400">SPEED</div>
                  <div className="mt-0.5 font-bold text-[#0B0C0E]">{row.speed}</div>
                </div>
                <div className="rounded bg-white p-1.5">
                  <div className="text-neutral-400">MLR</div>
                  <div className="mt-0.5 font-bold text-[#0B0C0E]">{row.mlrLoad}</div>
                </div>
                <div className="rounded bg-[#0B0C0E] p-1.5 text-white">
                  <div className="text-neutral-400">WHEN</div>
                  <div className="mt-0.5 font-bold">{row.phase}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Levers Matrix */}
        <div className="mt-3 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-2.5 pr-4">Lever</th>
                <th className="py-2.5 px-3 text-center">Citation Impact</th>
                <th className="py-2.5 px-3 text-center">Speed</th>
                <th className="py-2.5 px-3 text-center">MLR Load</th>
                <th className="py-2.5 pl-3 text-right">Phase</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {AEO_LEVERS.map((row) => (
                <tr key={row.lever}>
                  <td className="py-3 pr-4 font-semibold text-[#0B0C0E]">{row.lever}</td>
                  <td
                    className={`py-3 px-3 text-center font-mono font-bold ${
                      row.impact === 'High' ? 'bg-[#D90429]/[0.06] text-[#D90429]' : 'text-neutral-700'
                    }`}
                  >
                    {row.impact}
                  </td>
                  <td
                    className={`py-3 px-3 text-center font-mono font-semibold ${
                      row.speed === 'Fast' ? 'bg-emerald-50 text-emerald-800' : 'text-neutral-600'
                    }`}
                  >
                    {row.speed}
                  </td>
                  <td className="py-3 px-3 text-center font-mono text-neutral-700">{row.mlrLoad}</td>
                  <td className="py-3 pl-3 text-right font-mono font-semibold text-[#0B0C0E] whitespace-nowrap">
                    {row.phase}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 10-Question AEO Coverage Heatmap */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-100 pb-3">
          <div>
            <h2 className="font-display text-base font-bold text-[#0B0C0E]">
              10-Question AEO Heatmap: Abbott ({abbottAnswered}/{totalQuestions}) vs. PharmEasy ({pharmeasyAnswered}/{totalQuestions}) &amp; Apollo ({apolloAnswered}/{totalQuestions})
            </h2>
            <p className="mt-0.5 text-xs text-neutral-500">
              Empty stomach, side effects, kidney stones, skin/hair &amp; diabetics are answered by pharmacies but missing on Abbott’s page.
            </p>
          </div>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="mt-4 space-y-2.5 lg:hidden">
          {AEO_QUESTION_MATRIX.map((row) => {
            const competitors = [
              row.tata1mg ? '1mg' : null,
              row.apollo ? 'Apollo' : null,
              row.pharmeasy ? 'PharmEasy' : null,
              row.netmeds ? 'Netmeds' : null,
              row.practo ? 'Practo' : null,
              row.metropolis ? 'Metropolis' : null,
            ].filter(Boolean);
            return (
              <div
                key={row.question}
                className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#0B0C0E]">{row.question}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-neutral-500">
                      {row.volume} {row.kd !== '—' ? `· ${row.kd}` : ''}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                      row.abbott ? 'bg-emerald-100 text-emerald-800' : 'bg-[#D90429]/10 text-[#D90429]'
                    }`}
                  >
                    Abbott: {row.abbott ? 'Yes' : 'Gap'}
                  </span>
                </div>
                <p className="mt-2 text-xs text-neutral-700">{row.executionNote}</p>
                <div className="mt-2 rounded bg-white p-2 text-[11px] text-neutral-600">
                  <strong className="text-[#0B0C0E]">Control:</strong> {row.importantControl}
                </div>
                <div className="mt-2 font-mono text-[10px] text-neutral-500">
                  Answered by ({competitors.length}/6): {competitors.join(', ')}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Coverage Matrix */}
        <div className="mt-4 hidden overflow-x-auto lg:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-2 pr-3">Consumer Question &amp; Control</th>
                <th className="py-2 px-2 text-center bg-[#D90429]/[0.05] text-[#D90429]">Abbott</th>
                <th className="py-2 px-2 text-center">1mg</th>
                <th className="py-2 px-2 text-center">Apollo</th>
                <th className="py-2 px-2 text-center">PharmEasy</th>
                <th className="py-2 px-2 text-center">Netmeds</th>
                <th className="py-2 px-2 text-center">Practo</th>
                <th className="py-2 px-2 text-center">Metropolis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {AEO_QUESTION_MATRIX.map((row) => {
                const cells = [
                  row.tata1mg,
                  row.apollo,
                  row.pharmeasy,
                  row.netmeds,
                  row.practo,
                  row.metropolis,
                ];
                return (
                  <tr key={row.question} className="align-top">
                    <td className="py-3 pr-3">
                      <div className="font-bold text-[#0B0C0E]">{row.question}</div>
                      <div className="font-mono text-[10px] text-neutral-500">
                        {row.volume} {row.kd && row.kd !== '—' ? `· ${row.kd}` : ''}
                      </div>
                      <div className="mt-1 text-[11px] text-neutral-600">{row.importantControl}</div>
                    </td>
                    <td className="py-3 px-2 text-center bg-[#D90429]/[0.03]">
                      {row.abbott ? (
                        <Check className="mx-auto h-4 w-4 text-emerald-700" aria-label="Covered" />
                      ) : (
                        <span className="font-mono text-[10px] font-bold text-[#D90429]">GAP</span>
                      )}
                    </td>
                    {cells.map((ok, i) => (
                      <td key={i} className="py-3 px-2 text-center">
                        {ok ? (
                          <Check className="mx-auto h-4 w-4 text-[#0B0C0E]" aria-label="Covered" />
                        ) : (
                          <Minus className="mx-auto h-3.5 w-3.5 text-neutral-300" aria-label="Not seen" />
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Answer-First Content Blueprint */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#0B0C0E]">
          6-Part Answer-First Page &amp; PAA Blueprint
        </h2>
        <p className="mt-1 text-xs text-neutral-500">
          Every Month 1–6 article and hub block follows this structure so search engines and LLMs extract crisp facts immediately.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ANSWER_FIRST_TEMPLATE.map((item) => (
            <div key={item.element} className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3.5">
              <div className="font-mono text-xs font-bold text-[#D90429]">{item.element}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-700">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <ChapterTakeaway>
        Closing the 5 high-intent Abbott FAQ gaps (empty stomach, side effects, kidney stones, skin/hair collagen clarity,
        and diabetics) in Answer-First format gives AI Overviews and People Also Ask a single compliant canonical source.
      </ChapterTakeaway>
    </div>
  );
}
