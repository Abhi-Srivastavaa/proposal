import { ArrowRight } from 'lucide-react';
import { EXECUTIVE_STRIP_METRICS, ZAPACK_ASSETS } from '../../data/proposalData';

interface ChapterOverviewProps {
  onNavigate: (chapterId: string) => void;
  onOpenScopeModal: () => void;
}

const OVERVIEW_QUESTIONS = [
  {
    number: 'QUESTION 01',
    question: 'Why do third-party pharmacies own Page 1 while Abbott’s page gets zero search visibility?',
    linkLabel: 'Current status & audit →',
    targetId: 'status',
  },
  {
    number: 'QUESTION 02',
    question: 'Who defines Limcee vs Celin across Indian SERPs, and where do retailer facts conflict?',
    linkLabel: 'Competition & conflicts →',
    targetId: 'competition',
  },
  {
    number: 'QUESTION 03',
    question: 'What turns Limcee into the verified answer AI engines cite on ChatGPT, Gemini & Google AI?',
    linkLabel: 'AEO & GEO playbook →',
    targetId: 'aeo',
  },
];

export function ChapterOverview({ onNavigate, onOpenScopeModal }: ChapterOverviewProps) {
  return (
    <div className="space-y-6">
      {/* Main Dark Obsidian Brief Card (Reference Overview Style in Zapack Palette) */}
      <section
        aria-label="Executive Overview"
        className="rounded-2xl bg-[#0B0C0E] p-5 text-white shadow-lg sm:p-8 lg:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D90429]">
            Limcee · AEO, GEO &amp; Organic Visibility · India
          </div>
          <div className="flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/90 px-2.5 py-1">
            <img
              src={ZAPACK_ASSETS.logoPath}
              alt="Zapack"
              referrerPolicy="no-referrer"
              className="h-4 w-4 rounded-full object-cover"
            />
            <span className="font-mono text-[10px] font-medium text-neutral-300">
              Prepared by Zapack
            </span>
          </div>
        </div>

        <h1 className="mt-5 max-w-2xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
          Millions know the name. What does AI say when they ask?
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
          A complete SEO, AEO &amp; GEO audit, 54-task operational ledger, and Month 1 sprint plan for Abbott
          India’s flagship Vitamin C brand — built around one primary goal: turning Limcee into the trusted,
          MLR-compliant answer consumers and AI engines cite across India.
        </p>

        {/* 3 Clickable Jump Question Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
          {OVERVIEW_QUESTIONS.map((item) => (
            <button
              key={item.number}
              type="button"
              onClick={() => onNavigate(item.targetId)}
              className="group flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/75 p-4 text-left transition-colors hover:border-[#D90429]/60 hover:bg-neutral-900 cursor-pointer"
            >
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D90429]">
                  {item.number}
                </div>
                <p className="mt-2 text-[13px] font-semibold leading-snug text-neutral-100">
                  {item.question}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-neutral-300 transition-colors group-hover:text-white">
                {item.linkLabel}
              </span>
            </button>
          ))}
        </div>

        {/* Brief Metadata Strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-neutral-800 pt-5 sm:grid-cols-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
              Product
            </div>
            <div className="mt-1 text-xs font-medium text-neutral-100">
              Limcee range (5 SKUs)
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
              Market
            </div>
            <div className="mt-1 text-xs font-medium text-neutral-100">
              India · English &amp; Hindi
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
              Primary Focus
            </div>
            <div className="mt-1 text-xs font-medium text-neutral-100">
              AEO + GEO AI citations
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
              Governance
            </div>
            <div className="mt-1 text-xs font-medium text-neutral-100">
              Every asset through MLR
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('status')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D90429] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B00320] cursor-pointer"
          >
            Start reading
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('aeo')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white cursor-pointer"
          >
            Jump to AEO &amp; GEO
          </button>
          <button
            type="button"
            onClick={onOpenScopeModal}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-neutral-400 underline-offset-4 hover:text-white hover:underline cursor-pointer"
          >
            Confirm Month 1 Scope
          </button>
        </div>
      </section>

      {/* Headline Audit Strip */}
      <section aria-label="Headline Baseline Metrics">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {EXECUTIVE_STRIP_METRICS.map((item) => {
            const accentClass =
              item.tone === 'critical'
                ? 'text-[#D90429]'
                : item.tone === 'positive'
                  ? 'text-emerald-700'
                  : 'text-[#0B0C0E]';
            return (
              <div
                key={item.label}
                className="rounded-xl border border-neutral-200 bg-white p-4"
              >
                <div className={`font-display text-2xl font-extrabold tabular-nums sm:text-3xl ${accentClass}`}>
                  {item.value}
                </div>
                <div className="mt-1 text-xs font-bold text-[#0B0C0E]">{item.label}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-neutral-500">
                  {item.sublabel}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
