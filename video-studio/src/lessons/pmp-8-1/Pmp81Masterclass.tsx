import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp81DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01IncompleteClosure } from './Ch01IncompleteClosure';
import { Ch02ClosingChecklist } from './Ch02ClosingChecklist';
import { Ch02ThreeProofs } from './Ch02ThreeProofs';
import { Ch04WarrantyOpsHandover } from './Ch04WarrantyOpsHandover';
import { Ch03OutroPmp81 } from './Ch03OutroPmp81';

const CHAPTERS: Record<string, React.FC> = {
  ch01_incomplete_closure: Ch01IncompleteClosure,
  ch02_closing_checklist: Ch02ClosingChecklist,
  ch03_three_proofs: Ch02ThreeProofs,
  ch04_warranty_ops_handover: Ch04WarrantyOpsHandover,
  ch05_outro: Ch03OutroPmp81,
};

export const Pmp81Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01IncompleteClosure;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
