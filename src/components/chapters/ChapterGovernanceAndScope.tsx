import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench } from 'lucide-react';
import {
  COMPLIANCE_PILLARS,
  KPI_DASHBOARD_ROWS,
  TEAM_TOOLKIT,
} from '../../data/proposalData';
import { ChapterHeader } from './ChapterHeader';

interface ChapterGovernanceAndScopeProps {
  onOpenScopeModal: (track: 'hub' | 'external') => void;
}

export function ChapterGovernanceAndScope({
  onOpenScopeModal,
}: ChapterGovernanceAndScopeProps) {
  const [scopeTrack, setScopeTrack] = useState<'hub' | 'external'>('hub');

  return (
    <div>
      <ChapterHeader
        number="11"
        eyebrow="KPIs, Compliance by Design & Execution Scope"
        title="Strict healthcare compliance, clear monthly KPI formulae & two flexible operating tracks."
        subtitle="Every claim passes Abbott MLR sign-off, progress is measured without vanity metrics, and engagement adapts based on Abbott CMS access."
      />

      {/* 8-Row Monthly KPI Dashboard */}
      <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#0B0C0E]">
          Monthly KPI Dashboard &amp; Measurement Formulae
        </h2>

        {/* Mobile Cards */}
        <div className="mt-4 space-y-2.5 md:hidden">
          {KPI_DASHBOARD_ROWS.map((row) => (
            <div key={row.kpi} className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3.5">
              <div className="text-sm font-bold text-[#0B0C0E]">{row.kpi}</div>
              <div className="mt-1 inline-block rounded bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-[#D90429]">
                {row.target}
              </div>
              <p className="mt-1.5 text-xs text-neutral-600">{row.measurement}</p>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="mt-4 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-2 pr-4">KPI Metric</th>
                <th className="py-2 pr-4">Measurement Method &amp; Formula</th>
                <th className="py-2 text-right">Target Benchmark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {KPI_DASHBOARD_ROWS.map((row) => (
                <tr key={row.kpi}>
                  <td className="py-3 pr-4 font-bold text-[#0B0C0E] whitespace-nowrap">{row.kpi}</td>
                  <td className="py-3 pr-4 text-neutral-700">{row.measurement}</td>
                  <td className="py-3 text-right font-mono font-bold text-[#D90429] whitespace-nowrap">
                    {row.target}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Compliance By Design */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#D90429]" aria-hidden="true" />
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Compliance by Design (Abbott OTC &amp; YMYL Governance)
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {COMPLIANCE_PILLARS.map((pillar) => (
            <div key={pillar.title} className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4">
              <h3 className="font-display text-sm font-bold text-[#0B0C0E]">{pillar.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Scope Boundary Selector + Team & Toolkit */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Choose Your Execution Scope Track
          </h2>
          <p className="mt-1 text-xs text-neutral-500">
            Depending on CMS access, execution runs with Abbott hub ownership or purely off-page/retailer optimization.
          </p>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setScopeTrack('hub')}
              className={`min-h-[44px] rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                scopeTrack === 'hub'
                  ? 'border-[#D90429] bg-[#D90429]/[0.05]'
                  : 'border-neutral-200 bg-[#F7F8FA]'
              }`}
            >
              <div className="text-xs font-bold text-[#0B0C0E]">Owned Hub + Ecosystem</div>
              <div className="mt-0.5 text-[11px] text-neutral-600">
                Remove noindex, publish Master Fact Sheet &amp; variant sections + retail fixes.
              </div>
            </button>
            <button
              type="button"
              onClick={() => setScopeTrack('external')}
              className={`min-h-[44px] rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                scopeTrack === 'external'
                  ? 'border-[#D90429] bg-[#D90429]/[0.05]'
                  : 'border-neutral-200 bg-[#F7F8FA]'
              }`}
            >
              <div className="text-xs font-bold text-[#0B0C0E]">Off-Page &amp; Retail Only</div>
              <div className="mt-0.5 text-[11px] text-neutral-600">
                Zero website development; focus on 16+ marketplaces, Q&amp;A &amp; GEO outreach.
              </div>
            </button>
          </div>

          <div className="mt-3 rounded-lg bg-[#F7F8FA] p-3 text-xs text-neutral-700">
            {scopeTrack === 'hub' ? (
              <span>
                <strong className="text-[#0B0C0E]">Included:</strong> Abbott URL inspection &amp; noindex removal, XML
                sitemap, 700–900w Master Fact Sheet, schema deployment, plus full pharmacy &amp; AI tracking.
              </span>
            ) : (
              <span>
                <strong className="text-[#0B0C0E]">Boundary Note:</strong> Website development &amp; site technical SEO are
                excluded; all work focuses on marketplace listings, public brand facts, external blogs, and GEO citations.
              </span>
            )}
          </div>
        </section>

        <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-[#0B0C0E]">
              Zapack Team &amp; Audit Stack
            </h2>
            <span className="font-mono text-xs font-bold text-[#D90429]">
              {TEAM_TOOLKIT.yearsExperience} · {TEAM_TOOLKIT.teamSize}
            </span>
          </div>
          <ul className="mt-3 space-y-1.5 text-xs text-neutral-700">
            {TEAM_TOOLKIT.capabilities.map((cap) => (
              <li key={cap} className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D90429]" aria-hidden="true" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-neutral-100 pt-3">
            <Wrench className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
            {TEAM_TOOLKIT.tools.map((tool) => (
              <span
                key={tool}
                className="rounded bg-[#F7F8FA] px-2 py-0.5 font-mono text-[10px] font-semibold text-neutral-700"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Kick-Off CTA Banner */}
      <section className="mt-6 rounded-2xl bg-[#0B0C0E] p-5 text-white sm:p-6">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#D90429]">
          Immediate Next Steps · Week 1 Kick-Off
        </div>
        <h2 className="mt-1 font-display text-xl font-bold text-white">
          Ready to establish Limcee’s AI &amp; organic baseline in 30 days.
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs text-neutral-300 sm:grid-cols-3">
          <div className="rounded-lg bg-neutral-900 p-3">
            <strong className="text-white">1. Access &amp; GSC:</strong> Confirm Search Console, GA4 &amp; retailer portal permissions.
          </div>
          <div className="rounded-lg bg-neutral-900 p-3">
            <strong className="text-white">2. Approved PI PDF:</strong> Lock single Master Fact Sheet composition &amp; storage rules via MLR.
          </div>
          <div className="rounded-lg bg-neutral-900 p-3">
            <strong className="text-white">3. Week 1 Audit:</strong> Verify noindex tag removal &amp; capture initial 40-prompt AI benchmark.
          </div>
        </div>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => onOpenScopeModal(scopeTrack)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D90429] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B00320] cursor-pointer"
          >
            Confirm Scope &amp; Start Month 1
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
