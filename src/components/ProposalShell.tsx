import { ReactNode, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Printer, X } from 'lucide-react';
import { CHAPTERS, ChapterMeta, ZAPACK_ASSETS } from '../data/proposalData';

interface ProposalShellProps {
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
  onOpenScopeModal: () => void;
  children: ReactNode;
}

export function ProposalShell({
  activeChapterId,
  onSelectChapter,
  onOpenScopeModal,
  children,
}: ProposalShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const activeChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];
  const prevChapter: ChapterMeta | null = activeIndex > 0 ? CHAPTERS[activeIndex - 1] : null;
  const nextChapter: ChapterMeta | null =
    activeIndex < CHAPTERS.length - 1 ? CHAPTERS[activeIndex + 1] : null;

  const progressPercent = Math.round(((activeIndex + 1) / CHAPTERS.length) * 100);

  const proposalChapters = CHAPTERS.filter((c) => c.sectionGroup === 'Proposal');
  const researchChapters = CHAPTERS.filter((c) => c.sectionGroup === 'Research');

  const navigateTo = (id: string) => {
    setMobileMenuOpen(false);
    onSelectChapter(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0B0C0E] lg:flex">
      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Proposal Chapters"
        className="no-print hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[272px] lg:shrink-0 lg:flex-col lg:border-r lg:border-neutral-200 lg:bg-white"
      >
        <div className="flex items-center justify-between gap-2 border-b border-neutral-200 px-4 py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={ZAPACK_ASSETS.logoPath}
              alt="Zapack logo"
              referrerPolicy="no-referrer"
              className="h-7 w-7 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0">
              <div className="truncate font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B0C0E]">
                Zapack · Limcee
              </div>
              <div className="truncate font-mono text-[10px] text-neutral-500">
                AEO &amp; GEO Strategy
              </div>
            </div>
          </div>
          <span className="shrink-0 rounded bg-[#D90429]/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#D90429]">
            v2.0
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3">
          <div className="px-2 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            Proposal
          </div>
          <ul className="space-y-0.5">
            {proposalChapters.map((chap) => {
              const isActive = chap.id === activeChapter.id;
              return (
                <li key={chap.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(chap.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] cursor-pointer ${
                      isActive
                        ? 'bg-[#D90429]/10 font-semibold text-[#D90429]'
                        : 'text-neutral-700 hover:bg-neutral-100 hover:text-[#0B0C0E]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className={`w-5 shrink-0 font-mono text-[11px] tabular-nums ${
                          isActive ? 'font-bold text-[#D90429]' : 'text-neutral-400'
                        }`}
                      >
                        {chap.number}
                      </span>
                      <span className="truncate">{chap.shortTitle}</span>
                    </span>
                    {chap.badge && (
                      <span
                        className={`shrink-0 font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-[#D90429]' : 'text-neutral-400'
                        }`}
                      >
                        {chap.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 px-2 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            Research
          </div>
          <ul className="space-y-0.5">
            {researchChapters.map((chap) => {
              const isActive = chap.id === activeChapter.id;
              return (
                <li key={chap.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(chap.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] cursor-pointer ${
                      isActive
                        ? 'bg-[#D90429]/10 font-semibold text-[#D90429]'
                        : 'text-neutral-700 hover:bg-neutral-100 hover:text-[#0B0C0E]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className={`w-5 shrink-0 font-mono text-[11px] tabular-nums ${
                          isActive ? 'font-bold text-[#D90429]' : 'text-neutral-400'
                        }`}
                      >
                        {chap.number}
                      </span>
                      <span className="truncate">{chap.shortTitle}</span>
                    </span>
                    {chap.badge && (
                      <span
                        className={`shrink-0 font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-[#D90429]' : 'text-neutral-400'
                        }`}
                      >
                        {chap.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-neutral-200 bg-white p-3">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-neutral-500 tabular-nums">
            <span>
              Page {activeIndex + 1} of {CHAPTERS.length}
            </span>
            <span>{progressPercent}%</span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full rounded-full bg-[#D90429] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="mt-3 rounded-xl bg-[#0B0C0E] p-3 text-white">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#D90429]">
              The Ask
            </div>
            <p className="mt-1 text-xs leading-relaxed text-neutral-300">
              Approve Month 1 noindex fix &amp; Master Fact Sheet sprint so baseline AI readout lands in Week 4.
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenScopeModal}
                className="flex-1 whitespace-nowrap rounded-lg bg-[#D90429] px-3 py-1.5 text-center text-xs font-semibold text-white transition-colors hover:bg-[#B00320] cursor-pointer"
              >
                Confirm Scope →
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                aria-label="Print current view"
                title="Print"
                className="shrink-0 rounded-lg border border-neutral-700 p-1.5 text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Sticky Top Switcher */}
        <div className="no-print sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-xs lg:hidden">
          <div className="flex h-14 items-center justify-between gap-2 px-3">
            <button
              type="button"
              onClick={() => prevChapter && navigateTo(prevChapter.id)}
              disabled={!prevChapter}
              aria-label="Previous chapter"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#0B0C0E] transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label="Open chapter menu"
              className="flex h-10 min-w-0 flex-1 items-center justify-between gap-2 rounded-lg border border-neutral-200 bg-[#F7F8FA] px-3 text-left text-xs font-semibold text-[#0B0C0E] transition-colors hover:border-neutral-300 cursor-pointer"
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <img
                  src={ZAPACK_ASSETS.logoPath}
                  alt="Zapack"
                  referrerPolicy="no-referrer"
                  className="h-4 w-4 shrink-0 rounded-full object-cover"
                />
                <span className="truncate">{activeChapter.shortTitle}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-neutral-500 tabular-nums">
                {activeIndex + 1} of {CHAPTERS.length}
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => nextChapter && navigateTo(nextChapter.id)}
              disabled={!nextChapter}
              aria-label="Next chapter"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-[#0B0C0E] transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="h-0.5 w-full bg-neutral-100">
            <div
              className="h-full bg-[#D90429] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Mobile Chapter Drawer Overlay */}
        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Chapter Index"
            className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
          >
            <div className="flex h-14 items-center justify-between border-b border-neutral-200 px-4">
              <div className="flex items-center gap-2.5">
                <img
                  src={ZAPACK_ASSETS.logoPath}
                  alt="Zapack logo"
                  referrerPolicy="no-referrer"
                  className="h-7 w-7 rounded-full object-cover"
                />
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0B0C0E]">
                    Zapack · Limcee Proposal
                  </div>
                  <div className="font-mono text-[10px] text-neutral-500">
                    13 Chapters · AEO &amp; GEO Focus
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close chapter menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 hover:bg-neutral-100 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                Proposal
              </div>
              <ul className="space-y-1">
                {CHAPTERS.map((chap) => {
                  const isActive = chap.id === activeChapter.id;
                  return (
                    <li key={chap.id}>
                      <button
                        type="button"
                        onClick={() => navigateTo(chap.id)}
                        className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#D90429]/10 font-semibold text-[#D90429]'
                            : 'text-neutral-800 hover:bg-neutral-100'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="w-6 shrink-0 font-mono text-xs text-neutral-400 tabular-nums">
                            {chap.number}
                          </span>
                          <span className="truncate">{chap.title}</span>
                        </span>
                        {chap.badge && (
                          <span className="shrink-0 font-mono text-xs text-neutral-400 tabular-nums">
                            {chap.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 rounded-xl bg-[#0B0C0E] p-4 text-white">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#D90429]">
                  The Ask
                </div>
                <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                  Approve Month 1 noindex fix, Master Fact Sheet, and 40-prompt AI baseline.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenScopeModal();
                  }}
                  className="mt-3 min-h-[44px] w-full rounded-lg bg-[#D90429] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B00320] cursor-pointer"
                >
                  Confirm Scope &amp; Kick-Off →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Active Chapter Body */}
        <main className="mx-auto w-full max-w-4xl flex-1 px-3.5 py-5 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          {children}

          {/* Bottom Chapter Prev/Next Bar */}
          <nav
            aria-label="Chapter pagination"
            className="no-print mt-10 flex flex-col gap-3 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between"
          >
            {prevChapter ? (
              <button
                type="button"
                onClick={() => navigateTo(prevChapter.id)}
                className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-left transition-colors hover:border-neutral-300 hover:bg-neutral-50 sm:justify-start cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-neutral-500" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    Previous · {prevChapter.number}
                  </div>
                  <div className="truncate text-sm font-semibold text-[#0B0C0E]">
                    {prevChapter.shortTitle}
                  </div>
                </div>
              </button>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextChapter ? (
              <button
                type="button"
                onClick={() => navigateTo(nextChapter.id)}
                className="flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-[#0B0C0E] bg-[#0B0C0E] px-4 py-2.5 text-left text-white transition-colors hover:bg-neutral-800 sm:justify-end sm:text-right cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    Next · {nextChapter.number}
                  </div>
                  <div className="truncate text-sm font-semibold text-white">
                    {nextChapter.shortTitle}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#D90429]" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenScopeModal}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D90429] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B00320] cursor-pointer"
              >
                Confirm Scope &amp; Kick-Off
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </nav>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200/70 pt-4 text-[11px] text-neutral-500">
            <span>
              Prepared by <strong className="text-[#0B0C0E]">Zapack</strong> for{' '}
              <strong className="text-[#0B0C0E]">{ZAPACK_ASSETS.preparedFor}</strong>
            </span>
            <span className="font-mono">MLR &amp; Approved PI Governed · {ZAPACK_ASSETS.dateLabel}</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
