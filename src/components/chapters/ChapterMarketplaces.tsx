import { useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { AuditStatus, LIMCEE_VARIANTS, RETAILER_LISTINGS } from '../../data/proposalData';
import { filterRetailerListings } from '../../utils/strategyCalculations';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

function ListingStatusBadge({ status }: { status: AuditStatus }) {
  const styles: Record<AuditStatus, string> = {
    CRITICAL: 'bg-[#D90429]/10 text-[#D90429]',
    GAP: 'bg-amber-100 text-amber-800',
    STALE: 'bg-neutral-200 text-neutral-700',
    STRENGTH: 'bg-emerald-100 text-emerald-800',
  };
  return (
    <span className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${styles[status]}`}>
      {status}
    </span>
  );
}

export function ChapterMarketplaces() {
  const [selectedVariantId, setSelectedVariantId] = useState(LIMCEE_VARIANTS[0].id);
  const [statusFilter, setStatusFilter] = useState<'ALL' | AuditStatus>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const activeVariant =
    LIMCEE_VARIANTS.find((v) => v.id === selectedVariantId) ?? LIMCEE_VARIANTS[0];
  const filteredListings = filterRetailerListings(RETAILER_LISTINGS, statusFilter, searchTerm);

  return (
    <div>
      <ChapterHeader
        number="04"
        eyebrow="SKU Variants & 16+ Marketplaces"
        title="Abbott shows only one SKU online, while 16+ pharmacies & quick-commerce apps list 5 distinct variants."
        subtitle="Explore the 5 Limcee SKUs and inspect every audited pharmacy, marketplace, and quick-commerce listing."
      />

      {/* Interactive 5 Limcee Variants Explorer */}
      <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="border-b border-neutral-100 pb-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D90429]">
            Portfolio Variant Matrix (5 Verified SKUs)
          </div>
          <h2 className="mt-0.5 font-display text-base font-bold text-[#0B0C0E]">
            Never merge Limcee 500 mg, Zinc, Active, Gummies &amp; Plus into one undifferentiated description
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Limcee SKU Variants"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {LIMCEE_VARIANTS.map((variant) => {
            const isSelected = variant.id === selectedVariantId;
            return (
              <button
                key={variant.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedVariantId(variant.id)}
                className={`min-h-[38px] whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#D90429] text-white'
                    : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                {variant.name}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 pb-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0B0C0E]">{activeVariant.name}</h3>
              <p className="text-xs font-medium text-[#D90429]">{activeVariant.strength}</p>
            </div>
            <span className="font-mono text-xs font-semibold text-neutral-700">
              {activeVariant.format} · {activeVariant.packSize}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
            <div className="rounded-lg bg-white p-3">
              <div className="font-mono text-[10px] font-bold uppercase text-neutral-500">
                MRP &amp; Approved Claims / Caution
              </div>
              <div className="mt-1 font-semibold text-[#0B0C0E]">{activeVariant.mrp}</div>
              <p className="mt-1 leading-relaxed text-neutral-600">{activeVariant.claims}</p>
            </div>
            <div className="rounded-lg bg-white p-3">
              <div className="font-mono text-[10px] font-bold uppercase text-neutral-500">
                Abbott Site Status &amp; Retailers
              </div>
              <p className="mt-1 font-medium text-[#D90429]">{activeVariant.abbottOwnedStatus}</p>
              <p className="mt-1 leading-relaxed text-neutral-600">
                <strong className="text-[#0B0C0E]">Live on:</strong> {activeVariant.retailerCoverage}
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-[#0B0C0E] p-3 text-xs text-white">
            <span className="font-mono text-[10px] font-bold uppercase text-[#D90429]">
              Priority Action:{' '}
            </span>
            <span className="text-neutral-200">{activeVariant.priorityAction}</span>
          </div>
        </div>
      </section>

      {/* Searchable 16+ Retailer & SERP Audit */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-neutral-100 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-base font-bold text-[#0B0C0E]">
              16-Platform SERP, Pharmacy &amp; Marketplace Audit ({filteredListings.length} shown)
            </h2>
            <p className="mt-0.5 text-xs text-neutral-500">
              Includes quick-commerce (Blinkit, Zepto, BigBasket), e-pharmacies, Flipkart, Amazon &amp; B2B portals.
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
              placeholder="Search platform or gap..."
              aria-label="Filter retailer listings"
              className="h-9 w-full rounded-lg border border-neutral-300 bg-white pl-8 pr-3 text-xs text-[#0B0C0E] focus:border-[#D90429] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(['ALL', 'CRITICAL', 'GAP', 'STALE', 'STRENGTH'] as const).map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`min-h-[34px] whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B0C0E] text-white'
                    : 'border border-neutral-200 bg-[#F7F8FA] text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        {filteredListings.length === 0 ? (
          <div className="mt-4 rounded-xl border border-neutral-200 bg-[#F7F8FA] p-6 text-center">
            <p className="text-sm font-semibold text-[#0B0C0E]">No matching retailer listings found.</p>
            <button
              type="button"
              onClick={() => {
                setStatusFilter('ALL');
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
              {filteredListings.map((item) => (
                <div key={item.platform} className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        {item.position && (
                          <span className="font-mono text-[11px] font-bold text-neutral-400 tabular-nums">
                            #{item.position}
                          </span>
                        )}
                        <span className="text-sm font-bold text-[#0B0C0E]">{item.platform}</span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-neutral-500">
                        {item.pageType} · {item.price}
                      </div>
                    </div>
                    <ListingStatusBadge status={item.status} />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-700">{item.findings}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D90429]">
                    <strong>Gap:</strong> {item.discrepancyOrGap}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-700">
                    <strong>Action:</strong> {item.plannedAction}
                  </p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0B0C0E] underline"
                    >
                      Inspect URL <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="mt-4 hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-200 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                    <th className="py-2 pr-3">Platform</th>
                    <th className="py-2 pr-3">Price / Rating</th>
                    <th className="py-2 pr-3">Observed Findings</th>
                    <th className="py-2 pr-3">Discrepancy / Action</th>
                    <th className="py-2 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {filteredListings.map((item) => (
                    <tr key={item.platform} className="align-top">
                      <td className="py-3 pr-3">
                        <div className="font-bold text-[#0B0C0E]">
                          {item.position ? `#${item.position} ` : ''}
                          {item.platform}
                        </div>
                        <div className="text-[11px] text-neutral-500">{item.pageType}</div>
                      </td>
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <div className="font-mono font-semibold text-[#0B0C0E] tabular-nums">{item.price}</div>
                        <div className="text-[11px] text-neutral-500">{item.rating}</div>
                      </td>
                      <td className="py-3 pr-3 leading-relaxed text-neutral-700">{item.findings}</td>
                      <td className="py-3 pr-3 leading-relaxed">
                        <div className="text-[#D90429]">{item.discrepancyOrGap}</div>
                        <div className="mt-1 text-neutral-600">{item.plannedAction}</div>
                      </td>
                      <td className="py-3 text-right whitespace-nowrap">
                        <ListingStatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      <ChapterTakeaway>
        All marketplace optimization (Blinkit, Zepto, BigBasket, Amazon, Flipkart, MKC Pharma, Bhaaskar Medicals) starts
        by sending pharmacies a single Master Fact Sheet — aligning titles, images, attributes, and pack size without
        claiming CMS control over third-party sites.
      </ChapterTakeaway>
    </div>
  );
}
