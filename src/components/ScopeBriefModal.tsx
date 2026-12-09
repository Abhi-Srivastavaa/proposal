import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { ZAPACK_ASSETS } from '../data/proposalData';

interface ScopeBriefModalProps {
  isOpen: boolean;
  defaultTrack: 'hub' | 'external';
  onClose: () => void;
}

export function ScopeBriefModal({ isOpen, defaultTrack, onClose }: ScopeBriefModalProps) {
  const [selectedTrack, setSelectedTrack] = useState<'hub' | 'external'>(defaultTrack);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('Abbott India · Limcee Brand Team');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedTrack(defaultTrack);
  }, [defaultTrack]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scope-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-lg rounded-xl border border-neutral-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
          <div className="flex items-center gap-3">
            <img
              src={ZAPACK_ASSETS.logoPath}
              alt="Zapack logo"
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-full object-cover"
            />
            <div>
              <h2 id="scope-modal-title" className="font-display text-lg font-bold text-[#0B0C0E]">
                Proposal Scope &amp; Kick-Off Confirmation
              </h2>
              <p className="text-xs text-neutral-500">Zapack × Limcee (Abbott India)</p>
            </div>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close scope modal"
            className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-[#0B0C0E] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" aria-hidden="true" />
            <h3 className="mt-3 font-display text-xl font-bold text-[#0B0C0E]">
              Kick-Off Brief Recorded
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Thank you, <strong className="text-[#0B0C0E]">{name}</strong> ({organization}). Your selected scope (
              <strong className="text-[#D90429]">
                {selectedTrack === 'hub' ? 'Owned Hub + Ecosystem' : 'Off-Page & Retail Only'}
              </strong>
              ) is ready for Week 1 baseline setup and MLR fact-sheet alignment.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 rounded-lg bg-[#0B0C0E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 cursor-pointer"
            >
              Return to Proposal
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <span className="block text-xs font-semibold text-[#0B0C0E]">Selected Execution Track</span>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSelectedTrack('hub')}
                  className={`rounded-lg border p-3 text-left text-xs transition-colors cursor-pointer ${
                    selectedTrack === 'hub'
                      ? 'border-[#D90429] bg-[#D90429]/5 text-[#0B0C0E]'
                      : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300'
                  }`}
                >
                  <div className="font-bold text-[#0B0C0E]">Owned Hub + Ecosystem</div>
                  <div className="mt-0.5 text-[11px] text-neutral-500">
                    Month 1 noindex fix + Fact Sheet + variants + retail
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTrack('external')}
                  className={`rounded-lg border p-3 text-left text-xs transition-colors cursor-pointer ${
                    selectedTrack === 'external'
                      ? 'border-[#D90429] bg-[#D90429]/5 text-[#0B0C0E]'
                      : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300'
                  }`}
                >
                  <div className="font-bold text-[#0B0C0E]">Off-Page &amp; Retail Only</div>
                  <div className="mt-0.5 text-[11px] text-neutral-500">
                    No website edits · Pure pharmacy, Q&amp;A &amp; GEO
                  </div>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="brief-name" className="block text-xs font-semibold text-[#0B0C0E]">
                  Full Name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-[#0B0C0E] focus:border-[#D90429] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="brief-email" className="block text-xs font-semibold text-[#0B0C0E]">
                  Work Email
                </label>
                <input
                  id="brief-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-[#0B0C0E] focus:border-[#D90429] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="brief-org" className="block text-xs font-semibold text-[#0B0C0E]">
                Brand / Organization
              </label>
              <input
                id="brief-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-[#0B0C0E] focus:border-[#D90429] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="brief-notes" className="block text-xs font-semibold text-[#0B0C0E]">
                Access &amp; MLR Notes (Optional)
              </label>
              <textarea
                id="brief-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="GSC/GA4 access readiness, priority retailers, or MLR review timeline..."
                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-[#0B0C0E] focus:border-[#D90429] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-[#D90429]">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 border-t border-neutral-200 pt-4">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-lg border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#D90429] px-5 py-2 text-xs font-semibold text-white hover:bg-[#B00320] cursor-pointer"
              >
                Confirm Kick-Off Brief
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
