import { Bot, CheckSquare, ShieldAlert } from 'lucide-react';
import {
  GEO_ENGINES_TRACKED,
  GEO_PROMPT_CLUSTERS,
} from '../../data/proposalData';
import { ChapterHeader, ChapterTakeaway } from './ChapterHeader';

const RECORD_PER_ANSWER = [
  'Mentioned? (Yes/No)',
  'Cited Domain & URL',
  'Variant Accurate? (500 / Zinc / Active / Gummies)',
  'Facts Match PI? (100mg + 400mg & Storage)',
  'Competitors Named (e.g. Celin)',
];

const GEO_HYPOTHESES = [
  {
    title: 'Brand mentions are fine; citations go to pharmacies',
    detail:
      'Because Limcee is a high-awareness 50-year-old OTC brand, AI models already recognize the name — yet they cite 1mg, Apollo, PharmEasy, Netmeds, and Practo because those pages are indexed, deeper, and FAQ-structured.',
  },
  {
    title: 'Conflicting retailer facts create hallucination risk',
    detail:
      'Apollo’s liquid-form FAQ, Truemeds’ 25°C vs 30°C & 450mg mismatch, and PharmEasy’s entity name conflict get blended by LLMs until Abbott issues one canonical Master Fact Sheet.',
  },
  {
    title: 'robots.txt is not the blocker — noindex is',
    detail:
      'Abbott’s robots.txt does not block GPTBot, ClaudeBot, PerplexityBot, or Google-Extended. AI search indexes that depend on Google/Bing inheritance simply skip Abbott’s page due to meta noindex.',
  },
  {
    title: 'Payoff is Answer Accuracy & Share of Voice, not clicks',
    detail:
      'With US AI health referrals averaging ~0.64% of traffic, the KPI is ensuring consumers receive clinically accurate composition, dosage, and safety answers citing approved sources.',
  },
];

export function ChapterGeoPlaybook() {
  return (
    <div>
      <ChapterHeader
        number="06"
        eyebrow="Major Focus · Generative Engine Optimization (GEO)"
        title="Tracking 30–40 fixed prompts across 4 AI engines to turn unverified brand chatter into accurate citations."
        subtitle="How we benchmark ChatGPT, Gemini, Perplexity & Google AI Mode monthly, what we record per answer, and how the Master Fact Sheet eliminates LLM errors."
      />

      {/* Engines Tracked & What We Record (Reference AEO/GEO Dual-Box Style) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-[#0B0C0E]">
              4 AI Engines Tracked Monthly
            </h2>
            <span className="font-mono text-[11px] font-bold text-[#D90429] tabular-nums">
              120–160 obs / mo
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {GEO_ENGINES_TRACKED.map((eng) => (
              <div
                key={eng.engine}
                className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-bold text-[#0B0C0E]">
                    <Bot className="h-3.5 w-3.5 text-[#D90429]" aria-hidden="true" />
                    {eng.engine}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-neutral-500">
                    {eng.scope}
                  </span>
                </div>
                <p className="mt-1 text-xs text-neutral-600">{eng.focus}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <div>
            <h2 className="font-display text-base font-bold text-[#0B0C0E]">
              What We Log Per AI Answer
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              Logged out, consistent India location &amp; repeated runs across 30–40 fixed prompts to control variance.
            </p>
            <ul className="mt-3 space-y-2">
              {RECORD_PER_ANSWER.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-lg border border-neutral-200 bg-[#F7F8FA] px-3 py-2 text-xs font-medium text-[#0B0C0E]"
                >
                  <CheckSquare className="h-3.5 w-3.5 shrink-0 text-[#D90429]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-lg bg-[#0B0C0E] p-3 text-xs text-neutral-200">
            <strong className="text-white">GEO KPI Formula:</strong> Mention Rate = valid mentions ÷ total valid
            (Target <strong className="text-[#D90429]">25%</strong>) · Citation Rate = cited source ÷ total valid
            (Target <strong className="text-[#D90429]">15%</strong>, 6m scenario <strong className="text-white">14–42%</strong>) ·
            Accuracy Target <strong className="text-emerald-400">90%+</strong>.
          </div>
        </section>
      </div>

      {/* 4 Prompt Clusters from Spreadsheet & Discoverability Report */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <h2 className="font-display text-base font-bold text-[#0B0C0E]">
          Fixed AI Prompt Library (Spreadsheet Rows 47–49 + Extended Panel)
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {GEO_PROMPT_CLUSTERS.map((cluster) => (
            <div
              key={cluster.cluster}
              className="rounded-xl border border-neutral-200 bg-[#F7F8FA] p-4"
            >
              <div className="font-mono text-[11px] font-bold text-[#D90429]">
                {cluster.cluster}
              </div>
              <ul className="mt-2.5 space-y-1.5">
                {cluster.prompts.map((prompt) => (
                  <li
                    key={prompt}
                    className="rounded bg-white px-2.5 py-1.5 font-mono text-[11px] text-[#0B0C0E]"
                  >
                    “{prompt}”
                  </li>
                ))}
              </ul>
              <p className="mt-2.5 text-xs leading-relaxed text-neutral-600">
                <strong className="text-[#0B0C0E]">Recorded:</strong> {cluster.whatWeRecord}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Hypotheses */}
      <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-6">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-[#D90429]" aria-hidden="true" />
          <h2 className="font-display text-base font-bold text-[#0B0C0E]">
            Four Core GEO Hypotheses Verified in Week 1 Baseline
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {GEO_HYPOTHESES.map((hyp, i) => (
            <div key={hyp.title} className="rounded-lg border border-neutral-200 bg-[#F7F8FA] p-3.5">
              <div className="font-mono text-[10px] font-bold uppercase text-[#D90429]">
                Hypothesis 0{i + 1}
              </div>
              <div className="mt-1 text-xs font-bold text-[#0B0C0E]">{hyp.title}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{hyp.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <ChapterTakeaway>
        Every "source cited instead" surfaced during Week 1 GEO prompt testing automatically populates our editorial
        outreach and retailer correction queue for Months 2–5.
      </ChapterTakeaway>
    </div>
  );
}
