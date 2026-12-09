import { AlertCircle, Star } from 'lucide-react';
import { COMPETITOR_COMPARISON, FACT_CONFLICTS } from '../../data/proposalData';
import { calculateReviewAdvantageMultiplier } from '../../utils/strategyCalculations';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

export function ChapterCompetition() {
  const multiplier = calculateReviewAdvantageMultiplier(
    COMPETITOR_COMPARISON.limcee.ratings1mg,
    COMPETITOR_COMPARISON.celin.ratings1mg
  );
  const totalRatings =
    COMPETITOR_COMPARISON.limcee.ratings1mg + COMPETITOR_COMPARISON.celin.ratings1mg;
  const limceeSharePct = ((COMPETITOR_COMPARISON.limcee.ratings1mg / totalRatings) * 100).toFixed(1);
  const celinSharePct = ((COMPETITOR_COMPARISON.celin.ratings1mg / totalRatings) * 100).toFixed(1);

  return (
    <div>
      <ChapterHeader
        number="02"
        eyebrow="Competitive Landscape & GEO Risk"
        title="Limcee holds a ~75× consumer rating lead over Celin, yet conflicting retailer facts confuse AI answers."
        subtitle="Head-to-head comparison against benchmark competitor Celin 500, ecosystem control map, and the 5 live factual conflicts hurting AI reliability."
      />

      {/* Brand Comparison Split Card */}
      <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Tata 1mg Consumer Proof &amp; Competitive Comparison
          </h2>
          <span className="rounded bg-[#D90429]/10 px-2.5 py-0.5 font-mono text-xs font-bold text-[#D90429] tabular-nums">
            {multiplier}× rating advantage
          </span>
        </div>

        {/* Share bar (inspired by reference cat split bar) */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[#0B0C0E]">
              Limcee ({COMPETITOR_COMPARISON.limcee.ratings1mg.toLocaleString()} ratings ·{' '}
              {limceeSharePct}%)
            </span>
            <span className="text-neutral-500">
              Celin 500 ({COMPETITOR_COMPARISON.celin.ratings1mg} · {celinSharePct}%)
            </span>
          </div>
          <div className="mt-2 flex h-7 w-full overflow-hidden rounded-lg bg-neutral-100 font-mono text-[11px] font-bold">
            <div
              className="flex items-center bg-[#0B0C0E] px-3 text-white tabular-nums"
              style={{ width: `${limceeSharePct}%` }}
            >
              18,803 ratings (4.5★)
            </div>
            <div
              className="flex items-center justify-center bg-[#D90429] text-white"
              style={{ width: `${celinSharePct}%`, minWidth: '18px' }}
              title="Celin 500: 248 ratings"
            />
          </div>
        </div>

        {/* Side-by-side Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#0B0C0E] bg-[#0B0C0E] p-4 text-white">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D90429]">
                Client Brand
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-amber-400 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                {COMPETITOR_COMPARISON.limcee.stars1mg}★
              </span>
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-white">
              {COMPETITOR_COMPARISON.limcee.brand}
            </h3>
            <dl className="mt-3 space-y-2 text-xs text-neutral-300">
              <div className="flex justify-between gap-2 border-b border-neutral-800 pb-1.5">
                <dt className="text-neutral-400">1mg Ratings / Reviews</dt>
                <dd className="font-mono font-semibold text-white tabular-nums">
                  18,803 / 3,614
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-neutral-800 pb-1.5">
                <dt className="text-neutral-400">Price / MRP (15s)</dt>
                <dd className="text-right font-medium text-white">
                  {COMPETITOR_COMPARISON.limcee.priceRange}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-neutral-800 pb-1.5">
                <dt className="text-neutral-400">Portfolio Breadth</dt>
                <dd className="text-right text-white">5 verified SKUs</dd>
              </div>
              <div className="pt-1 text-[11px] text-neutral-400">
                <strong className="text-[#D90429]">Risk:</strong> Brand hub is currently{' '}
                <span className="font-mono text-white">noindex</span>, ceding educational ownership to third-party sites.
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                Benchmark Competitor
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-neutral-700 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                {COMPETITOR_COMPARISON.celin.stars1mg}★
              </span>
            </div>
            <h3 className="mt-1 font-display text-lg font-bold text-[#0B0C0E]">
              {COMPETITOR_COMPARISON.celin.brand}
            </h3>
            <dl className="mt-3 space-y-2 text-xs text-neutral-600">
              <div className="flex justify-between gap-2 border-b border-neutral-200 pb-1.5">
                <dt>1mg Ratings</dt>
                <dd className="font-mono font-semibold text-[#0B0C0E] tabular-nums">
                  {COMPETITOR_COMPARISON.celin.ratings1mg}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-neutral-200 pb-1.5">
                <dt>Segment Focus</dt>
                <dd className="text-right font-medium text-[#0B0C0E]">
                  {COMPETITOR_COMPARISON.celin.variantsCount}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-neutral-200 pb-1.5">
                <dt>Comparison Priority</dt>
                <dd className="text-right font-medium text-[#0B0C0E]">
                  “Limcee vs Celin 500”
                </dd>
              </div>
              <div className="pt-1 text-[11px] text-neutral-500">
                Netmeds already hosts a live Limcee vs Celin comparison FAQ; Abbott needs an MLR-approved factual comparison page.
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Hub & Spoke Ecosystem Diagram (Adapted from Reference Cat Page) */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="border-b border-neutral-100 pb-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D90429]">
            Ecosystem Control Map
          </div>
          <h2 className="mt-1 font-display text-base font-bold text-[#0B0C0E]">
            Limcee is defined by 10+ retailers &amp; portals rather than an indexed Abbott hub
          </h2>
        </div>

        <div className="mt-4 w-full overflow-hidden">
          <svg
            viewBox="0 0 680 320"
            className="h-auto w-full"
            role="img"
            aria-label="Diagram showing Abbott Limcee non-indexed page surrounded by third-party retailers and health portals"
          >
            {/* Spokes */}
            {[
              [120, 62],
              [340, 44],
              [560, 62],
              [90, 160],
              [590, 160],
              [120, 260],
              [340, 276],
              [560, 260],
            ].map(([x2, y2], idx) => (
              <line
                key={idx}
                x1="340"
                y1="160"
                x2={x2}
                y2={y2}
                stroke="#E5E7EB"
                strokeWidth="2"
                strokeDasharray={idx % 2 === 0 ? 'none' : '4 4'}
              />
            ))}

            {/* Surrounding Retailer & Health Nodes */}
            {[
              { x: 120, y: 62, label: 'Tata 1mg (#1)', sub: '18.8K ratings · 16 sections' },
              { x: 340, y: 44, label: 'PharmEasy (#2)', sub: 'Abbott Healthcare entity' },
              { x: 560, y: 62, label: 'Apollo (#9)', sub: 'CRITICAL: liquid FAQ' },
              { x: 90, y: 160, label: 'Truemeds (#5)', sub: '25°C vs 30°C conflict' },
              { x: 590, y: 160, label: 'BigBasket (#6)', sub: 'Empty description' },
              { x: 120, y: 260, label: 'Practo', sub: 'Stale Dec 2021' },
              { x: 340, y: 276, label: 'Netmeds', sub: '19 FAQs · 400mg match' },
              { x: 560, y: 260, label: 'Metropolis / Niva', sub: 'Editorial health blogs' },
            ].map((node) => {
              const isAlert = node.sub.includes('CRITICAL') || node.sub.includes('conflict');
              return (
                <g key={node.label}>
                  <rect
                    x={node.x - 76}
                    y={node.y - 24}
                    width="152"
                    height="48"
                    rx="10"
                    fill="#F7F8FA"
                    stroke={isAlert ? '#D90429' : '#D1D5DB'}
                    strokeWidth={isAlert ? '1.5' : '1'}
                  />
                  <text
                    x={node.x}
                    y={node.y - 3}
                    textAnchor="middle"
                    className="fill-[#0B0C0E] text-[12px] font-bold"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 13}
                    textAnchor="middle"
                    fill={isAlert ? '#D90429' : '#6B7280'}
                    className="text-[10px]"
                    style={{ fontFamily: 'DM Sans, sans-serif' }}
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}

            {/* Center Node */}
            <circle cx="340" cy="160" r="64" fill="#0B0C0E" stroke="#D90429" strokeWidth="3" />
            <text
              x="340"
              y="151"
              textAnchor="middle"
              fill="#FFFFFF"
              className="text-[15px] font-bold"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Limcee
            </text>
            <text
              x="340"
              y="169"
              textAnchor="middle"
              fill="#FCA5A5"
              className="text-[11px] font-semibold"
              style={{ fontFamily: 'JetBrains Mono, monospace' }}
            >
              noindex owned page
            </text>
          </svg>
        </div>
      </section>

      {/* 5 Critical Fact Conflicts (GEO Contamination Risk) */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <div>
            <h2 className="font-display text-base font-bold text-[#0B0C0E]">
              5 Conflicting Facts Across Live Sites (Direct GEO Risk)
            </h2>
            <p className="mt-0.5 text-xs text-neutral-500">
              AI engines synthesize across retailer pages — every mismatch below degrades answer accuracy.
            </p>
          </div>
        </div>

        <div className="mt-2 space-y-3">
          {FACT_CONFLICTS.map((conflict, idx) => (
            <div
              key={conflict.id}
              className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#D90429]" aria-hidden="true" />
                  <span className="font-display text-sm font-bold text-[#0B0C0E]">
                    0{idx + 1}. {conflict.area}
                  </span>
                </div>
                <span className="font-mono text-[11px] font-semibold text-neutral-600">
                  {conflict.platformsInvolved}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div className="rounded-lg bg-white p-2.5">
                  <div className="font-mono text-[10px] font-bold uppercase text-[#D90429]">
                    Live Discrepancy
                  </div>
                  <p className="mt-1 leading-relaxed text-neutral-700">{conflict.conflictingDetails}</p>
                </div>
                <div className="rounded-lg bg-white p-2.5">
                  <div className="font-mono text-[10px] font-bold uppercase text-emerald-700">
                    Approved PI Standard
                  </div>
                  <p className="mt-1 leading-relaxed text-neutral-700">{conflict.approvedTruth}</p>
                </div>
                <div className="rounded-lg bg-white p-2.5">
                  <div className="font-mono text-[10px] font-bold uppercase text-neutral-500">
                    AI / GEO Consequence
                  </div>
                  <p className="mt-1 leading-relaxed text-neutral-700">{conflict.geoRisk}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ChapterTakeaway>
        With 75× more consumer ratings than Celin on Tata 1mg, Limcee has overwhelming market validation. Unifying
        these 5 facts under one Abbott Master Fact Sheet removes LLM hallucination while protecting brand accuracy.
      </ChapterTakeaway>
    </div>
  );
}
