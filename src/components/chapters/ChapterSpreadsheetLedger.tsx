import { useState } from 'react';
import { Search } from 'lucide-react';
import {
  MONTHLY_DELIVERABLE_VOLUMES,
  OFF_PAGE_CHANNELS,
  OffPageChannel,
  SPREADSHEET_54_TASKS,
  SpreadsheetTaskRow,
} from '../../data/proposalData';
import {
  filterOffPageChannels,
  filterSpreadsheetTasks,
} from '../../utils/strategyCalculations';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

const PHASE_FILTERS: ('ALL' | SpreadsheetTaskRow['phaseGroup'])[] = [
  'ALL',
  'URL Inventory (1–16)',
  'Keyword & Variant Clusters (17–31)',
  'Off-Page Workstreams (32–46)',
  'AI Prompt & KPI Benchmarks (47–54)',
];

const CHANNEL_CATEGORIES: ('ALL' | OffPageChannel['category'])[] = [
  'ALL',
  'Publishing',
  'Outreach',
  'Community',
  'Social',
  'Directory',
  'Bookmarking',
];

export function ChapterSpreadsheetLedger() {
  const [activeTab, setActiveTab] = useState<'tasks54' | 'channels18' | 'volumes'>('tasks54');
  const [phaseFilter, setPhaseFilter] = useState<'ALL' | SpreadsheetTaskRow['phaseGroup']>('ALL');
  const [channelCategory, setChannelCategory] = useState<'ALL' | OffPageChannel['category']>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTasks = filterSpreadsheetTasks(SPREADSHEET_54_TASKS, phaseFilter, searchTerm);
  const filteredChannels = filterOffPageChannels(OFF_PAGE_CHANNELS, channelCategory, searchTerm);

  return (
    <div>
      <ChapterHeader
        number="08"
        eyebrow="Operational Execution Ledger · Spreadsheet Complete Data"
        title="All 54 spreadsheet activities, 18 compliant off-page channels & monthly deliverable quotas."
        subtitle="Direct interactive view of the Limcee master spreadsheet (S:NO 1–54), third-party off-page distribution rules, and monthly execution volumes."
      />

      {/* Tab Switcher + Search */}
      <div className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Spreadsheet Ledger Sections" className="flex flex-wrap gap-1.5">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tasks54'}
            onClick={() => setActiveTab('tasks54')}
            className={`min-h-[38px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'tasks54'
                ? 'bg-[#0B0C0E] text-white'
                : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-700 hover:bg-neutral-100'
            }`}
          >
            All 54 Spreadsheet Tasks
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'channels18'}
            onClick={() => setActiveTab('channels18')}
            className={`min-h-[38px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'channels18'
                ? 'bg-[#0B0C0E] text-white'
                : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-700 hover:bg-neutral-100'
            }`}
          >
            18 Off-Page Channels
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'volumes'}
            onClick={() => setActiveTab('volumes')}
            className={`min-h-[38px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'volumes'
                ? 'bg-[#0B0C0E] text-white'
                : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-700 hover:bg-neutral-100'
            }`}
          >
            8 Monthly Quotas
          </button>
        </div>

        {activeTab !== 'volumes' && (
          <div className="relative w-full sm:w-56">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={activeTab === 'tasks54' ? 'Filter 54 tasks...' : 'Filter 18 channels...'}
              aria-label="Search spreadsheet rows"
              className="h-9 w-full rounded-lg border border-neutral-300 bg-white pl-8 pr-3 text-xs text-[#0B0C0E] focus:border-[#D90429] focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Tab 1: All 54 Tasks */}
      {activeTab === 'tasks54' && (
        <section className="mt-5 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div className="text-xs font-bold text-[#0B0C0E]">
              Showing <span className="font-mono text-[#D90429] tabular-nums">{filteredTasks.length}</span> of 54 rows
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 border-b border-neutral-100 pb-4">
            {PHASE_FILTERS.map((phase) => {
              const active = phaseFilter === phase;
              return (
                <button
                  key={phase}
                  type="button"
                  onClick={() => setPhaseFilter(phase)}
                  className={`min-h-[34px] whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D90429] text-white'
                      : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {phase}
                </button>
              );
            })}
          </div>

          {filteredTasks.length === 0 ? (
            <div className="mt-4 rounded-xl border border-neutral-200 bg-[#F7F8FA] p-6 text-center">
              <p className="text-sm font-semibold text-[#0B0C0E]">No matching tasks in the 54-row ledger.</p>
              <p className="mt-1 text-xs text-neutral-500">
                Try clearing your search filter or switching phase tabs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setPhaseFilter('ALL');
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
              <div className="mt-4 space-y-2.5 md:hidden">
                {filteredTasks.map((row) => (
                  <div key={row.sno} className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] font-bold text-[#D90429] tabular-nums">
                          S:NO {row.sno} · {row.phaseGroup}
                        </span>
                        <h3 className="mt-0.5 text-sm font-bold text-[#0B0C0E]">{row.activityAsset}</h3>
                      </div>
                    </div>
                    <div className="mt-1.5 break-all font-mono text-[11px] text-neutral-500">
                      {row.targetUrlPlatform}
                    </div>
                    <div className="mt-2 text-xs font-medium text-[#0B0C0E]">
                      Keywords: <span className="font-normal text-neutral-700">{row.keywordCluster}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-700">
                      {row.executionDeliverable}
                    </p>
                    <div className="mt-2 rounded bg-white p-2 text-[11px] text-neutral-600">
                      <strong className="text-[#0B0C0E]">KPI:</strong> {row.kpiMeasurement}
                    </div>
                    <div className="mt-1.5 text-[11px] text-neutral-500">{row.sourceNotes}</div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="mt-4 hidden overflow-x-auto md:block">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                      <th className="py-2 pr-2">#</th>
                      <th className="py-2 pr-3">Activity / Asset &amp; Target</th>
                      <th className="py-2 pr-3">Keyword / Prompt Cluster</th>
                      <th className="py-2 pr-3">Execution &amp; Deliverable</th>
                      <th className="py-2">KPI / Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredTasks.map((row) => (
                      <tr key={row.sno} className="align-top">
                        <td className="py-3 pr-2 font-mono font-bold text-[#D90429] tabular-nums">
                          {row.sno}
                        </td>
                        <td className="py-3 pr-3 max-w-[210px]">
                          <div className="font-bold text-[#0B0C0E]">{row.activityAsset}</div>
                          <div className="mt-0.5 break-all font-mono text-[10px] text-neutral-500">
                            {row.targetUrlPlatform}
                          </div>
                        </td>
                        <td className="py-3 pr-3 text-neutral-700 max-w-[180px]">{row.keywordCluster}</td>
                        <td className="py-3 pr-3 leading-relaxed text-neutral-700">{row.executionDeliverable}</td>
                        <td className="py-3 max-w-[190px]">
                          <div className="font-semibold text-[#0B0C0E]">{row.kpiMeasurement}</div>
                          <div className="mt-0.5 text-[11px] text-neutral-500">{row.sourceNotes}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      )}

      {/* Tab 2: 18 Off-Page Channels */}
      {activeTab === 'channels18' && (
        <section className="mt-5 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <div className="flex flex-wrap gap-1.5 border-b border-neutral-100 pb-4">
            {CHANNEL_CATEGORIES.map((cat) => {
              const active = channelCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setChannelCategory(cat)}
                  className={`min-h-[34px] whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D90429] text-white'
                      : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {filteredChannels.length === 0 ? (
            <div className="mt-4 rounded-xl border border-neutral-200 bg-[#F7F8FA] p-6 text-center">
              <p className="text-sm font-semibold text-[#0B0C0E]">No matching off-page channels.</p>
              <button
                type="button"
                onClick={() => {
                  setChannelCategory('ALL');
                  setSearchTerm('');
                }}
                className="mt-3 min-h-[38px] rounded-lg bg-[#0B0C0E] px-4 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {filteredChannels.map((ch) => (
                <div key={ch.sno} className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-mono text-[10px] font-bold text-[#D90429]">
                        #{ch.sno} · {ch.category} · {ch.activityType}
                      </div>
                      <h3 className="mt-0.5 font-display text-sm font-bold text-[#0B0C0E]">
                        {ch.platform}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0B0C0E]">
                      {ch.monthlyCadence}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-neutral-600">
                    <strong className="text-[#0B0C0E]">Targets:</strong> {ch.targetUrls}
                  </div>
                  <div className="mt-1 text-xs text-neutral-600">
                    <strong className="text-[#0B0C0E]">Keywords:</strong> {ch.keywords}
                  </div>
                  <div className="mt-2 rounded bg-white p-2 text-[11px] text-[#D90429]">
                    <strong>Compliance:</strong> {ch.governanceNote}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Tab 3: Monthly Deliverable Quotas */}
      {activeTab === 'volumes' && (
        <section className="mt-5 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Monthly Off-Page, AEO &amp; GEO Deliverable Quotas
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {MONTHLY_DELIVERABLE_VOLUMES.map((vol) => (
              <div key={vol.workstream} className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-[#0B0C0E]">{vol.workstream}</h3>
                  <span className="shrink-0 font-mono text-xs font-bold text-[#D90429] tabular-nums">
                    {vol.monthlyQuantity}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{vol.deliverable}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <ChapterTakeaway>
        Every off-page asset across all 54 tasks and 18 channels is governed: no fake local Google Business Profiles
        for a tablet, zero astroturfing on Reddit/Quora, and mandatory Abbott written authorization on directories.
      </ChapterTakeaway>
    </div>
  );
}
