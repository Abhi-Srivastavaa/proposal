import { useState } from 'react';
import { Search } from 'lucide-react';
import {
  KEYWORD_UNIVERSE,
  SEARCH_INTENT_GROUPS,
  TARGET_BLOG_TOPICS,
} from '../../data/proposalData';
import { filterKeywords } from '../../utils/strategyCalculations';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

export function ChapterContentAndKeywords() {
  const [sourceFilter, setSourceFilter] = useState<'ALL' | 'Semrush' | 'MerchantWords' | 'Month 1 Focus'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredKeywords = filterKeywords(KEYWORD_UNIVERSE, sourceFilter, searchTerm);

  return (
    <div>
      <ChapterHeader
        number="07"
        eyebrow="Keywords, Consumer Intents & Content Plan"
        title="578.6K combined demand, 8 compliant intent clusters, and 8 answer-first target guides."
        subtitle="Full keyword universe across Semrush India and MerchantWords Amazon India, guardrailed topic clusters, and the 8-article content calendar including the 33.1K Hindi opportunity."
      />

      {/* Filterable Keyword Universe */}
      <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-neutral-100 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-[#0B0C0E]">
              Keyword Universe ({filteredKeywords.length} Priority Terms)
            </h2>
            <p className="mt-0.5 text-xs text-neutral-500">
              Combines Semrush India (905 total ideas) + MerchantWords Amazon India + Month 1 sprint targets.
            </p>
          </div>
          <div className="relative w-full sm:w-56">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search keyword or intent..."
              aria-label="Search keywords"
              className="h-9 w-full rounded-lg border border-neutral-300 bg-white pl-8 pr-3 text-xs text-[#0B0C0E] focus:border-[#D90429] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(['ALL', 'Semrush', 'MerchantWords', 'Month 1 Focus'] as const).map((src) => {
            const active = sourceFilter === src;
            return (
              <button
                key={src}
                type="button"
                onClick={() => setSourceFilter(src)}
                className={`min-h-[34px] whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B0C0E] text-white'
                    : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                {src}
              </button>
            );
          })}
        </div>

        {filteredKeywords.length === 0 ? (
          <div className="mt-4 rounded-xl border border-neutral-200 bg-[#F7F8FA] p-6 text-center">
            <p className="text-sm font-semibold text-[#0B0C0E]">No matching keywords found.</p>
            <button
              type="button"
              onClick={() => {
                setSourceFilter('ALL');
                setSearchTerm('');
              }}
              className="mt-3 min-h-[38px] rounded-lg bg-[#0B0C0E] px-4 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {/* Mobile Stacked Cards */}
            <div className="mt-4 space-y-2 md:hidden">
              {filteredKeywords.map((kw) => (
                <div key={kw.keyword} className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-bold text-[#0B0C0E]">{kw.keyword}</div>
                    <span className="shrink-0 font-mono text-xs font-bold text-[#D90429] tabular-nums">
                      {kw.volume}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap gap-2 font-mono text-[10px] text-neutral-500">
                    <span>{kw.source}</span>
                    <span>· KD {kw.kd}</span>
                    <span>· {kw.intent}</span>
                  </div>
                  <div className="mt-1.5 text-xs text-neutral-700">{kw.recommendedRole}</div>
                  <div className="mt-0.5 text-[11px] text-neutral-500">Target: {kw.targetPage}</div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-200 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                    <th className="py-2 pr-3">Keyword</th>
                    <th className="py-2 pr-3 text-right">Volume</th>
                    <th className="py-2 px-3 text-center">KD</th>
                    <th className="py-2 pr-3">Source</th>
                    <th className="py-2 pr-3">Intent &amp; Role</th>
                    <th className="py-2">Target Page</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {filteredKeywords.map((kw) => (
                    <tr key={kw.keyword}>
                      <td className="py-2.5 pr-3 font-bold text-[#0B0C0E]">{kw.keyword}</td>
                      <td className="py-2.5 pr-3 text-right font-mono font-bold text-[#D90429] tabular-nums whitespace-nowrap">
                        {kw.volume}
                      </td>
                      <td className="py-2.5 px-3 text-center font-mono text-neutral-600 tabular-nums">{kw.kd}</td>
                      <td className="py-2.5 pr-3 font-mono text-[11px] text-neutral-500 whitespace-nowrap">{kw.source}</td>
                      <td className="py-2.5 pr-3 text-neutral-700">
                        <span className="font-semibold text-[#0B0C0E]">{kw.intent}</span> — {kw.recommendedRole}
                      </td>
                      <td className="py-2.5 text-neutral-600">{kw.targetPage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {/* 8 Search Intent Groups */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#0B0C0E]">
          8 Consumer Search Intent Groups &amp; Compliance Guardrails
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SEARCH_INTENT_GROUPS.map((grp, i) => (
            <div key={grp.group} className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xs font-bold text-[#0B0C0E]">
                  0{i + 1}. {grp.group}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {grp.exampleQueries.map((q) => (
                  <span
                    key={q}
                    className="rounded bg-white px-2 py-0.5 font-mono text-[10px] text-neutral-700"
                  >
                    {q}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[#D90429]">
                <strong>Guardrail:</strong> {grp.complianceGuardrail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8 Target Blog & Article Topics */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#0B0C0E]">
          8 Target Educational Articles &amp; Guides
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TARGET_BLOG_TOPICS.map((blog) => (
            <div key={blog.title} className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase text-[#D90429]">
                  {blog.targetMonth}
                </span>
                <span className="font-mono text-[10px] text-neutral-500">
                  {blog.primaryKeywords}
                </span>
              </div>
              <h3 className="mt-1 font-display text-xs font-bold text-[#0B0C0E]">
                {blog.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                {blog.executionNotes}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ChapterTakeaway>
        “limcee tablet uses in hindi” alone commands 33.1K monthly searches — making a medically reviewed Hindi guide in
        Months 3–6 our highest-upside regional expansion play.
      </ChapterTakeaway>
    </div>
  );
}
