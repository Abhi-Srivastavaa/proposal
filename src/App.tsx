import { useCallback, useEffect, useState } from 'react';
import { ProposalShell } from './components/ProposalShell';
import { ScopeBriefModal } from './components/ScopeBriefModal';
import { ChapterAeoPlaybook } from './components/chapters/ChapterAeoPlaybook';
import { ChapterCompetition } from './components/chapters/ChapterCompetition';
import { ChapterContentAndKeywords } from './components/chapters/ChapterContentAndKeywords';
import { ChapterEvidenceLedger } from './components/chapters/ChapterEvidenceLedger';
import { ChapterGeoPlaybook } from './components/chapters/ChapterGeoPlaybook';
import { ChapterGovernanceAndScope } from './components/chapters/ChapterGovernanceAndScope';
import { ChapterMarketplaces } from './components/chapters/ChapterMarketplaces';
import { ChapterMonth1Plan } from './components/chapters/ChapterMonth1Plan';
import { ChapterOverview } from './components/chapters/ChapterOverview';
import { ChapterProjectionsAndRoadmap } from './components/chapters/ChapterProjectionsAndRoadmap';
import { ChapterProofAndShift } from './components/chapters/ChapterProofAndShift';
import { ChapterSpreadsheetLedger } from './components/chapters/ChapterSpreadsheetLedger';
import { ChapterStatusAndAudit } from './components/chapters/ChapterStatusAndAudit';
import { CHAPTERS } from './data/proposalData';

function resolveInitialChapter(): string {
  const rawHash = window.location.hash.replace(/^#/, '').trim();
  const match = CHAPTERS.find((c) => c.id === rawHash);
  return match ? match.id : CHAPTERS[0].id;
}

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(resolveInitialChapter);
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultTrack, setDefaultTrack] = useState<'hub' | 'external'>('hub');

  const selectChapter = useCallback((chapterId: string) => {
    const valid = CHAPTERS.some((c) => c.id === chapterId);
    const nextId = valid ? chapterId : CHAPTERS[0].id;
    setActiveChapterId(nextId);
    if (window.location.hash !== `#${nextId}`) {
      window.history.replaceState(null, '', `#${nextId}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '').trim();
      if (CHAPTERS.some((c) => c.id === hashId)) {
        setActiveChapterId(hashId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const idx = CHAPTERS.findIndex((c) => c.id === activeChapterId);
      if (e.key === 'ArrowRight' && idx < CHAPTERS.length - 1) {
        selectChapter(CHAPTERS[idx + 1].id);
      } else if (e.key === 'ArrowLeft' && idx > 0) {
        selectChapter(CHAPTERS[idx - 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChapterId, modalOpen, selectChapter]);

  const openModalWithTrack = (track: 'hub' | 'external' = 'hub') => {
    setDefaultTrack(track);
    setModalOpen(true);
  };

  const renderChapter = () => {
    switch (activeChapterId) {
      case 'overview':
        return (
          <ChapterOverview
            onNavigate={selectChapter}
            onOpenScopeModal={() => openModalWithTrack('hub')}
          />
        );
      case 'status':
        return <ChapterStatusAndAudit />;
      case 'competition':
        return <ChapterCompetition />;
      case 'proof':
        return <ChapterProofAndShift />;
      case 'marketplaces':
        return <ChapterMarketplaces />;
      case 'aeo':
        return <ChapterAeoPlaybook />;
      case 'geo':
        return <ChapterGeoPlaybook />;
      case 'content':
        return <ChapterContentAndKeywords />;
      case 'spreadsheet':
        return <ChapterSpreadsheetLedger />;
      case 'month1':
        return <ChapterMonth1Plan />;
      case 'roadmap':
        return <ChapterProjectionsAndRoadmap />;
      case 'governance':
        return <ChapterGovernanceAndScope onOpenScopeModal={openModalWithTrack} />;
      case 'evidence':
        return <ChapterEvidenceLedger />;
      default:
        return (
          <ChapterOverview
            onNavigate={selectChapter}
            onOpenScopeModal={() => openModalWithTrack('hub')}
          />
        );
    }
  };

  return (
    <>
      <ProposalShell
        activeChapterId={activeChapterId}
        onSelectChapter={selectChapter}
        onOpenScopeModal={() => openModalWithTrack('hub')}
      >
        {renderChapter()}
      </ProposalShell>

      <ScopeBriefModal
        isOpen={modalOpen}
        defaultTrack={defaultTrack}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
