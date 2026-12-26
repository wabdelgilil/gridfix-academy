import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp94DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01PdcaSupport } from './Ch01PdcaSupport';
import { Ch02PdcaWheel } from './Ch02PdcaWheel';
import { Ch03FourWeekProof } from './Ch03FourWeekProof';
import { Ch04KaizenSopLock } from './Ch04KaizenSopLock';
import { Ch03OutroPmp94 } from './Ch03OutroPmp94';

const CHAPTERS: Record<string, React.FC> = {
  ch01_pdca_support: Ch01PdcaSupport,
  ch02_pdca_wheel: Ch02PdcaWheel,
  ch03_four_week_proof: Ch03FourWeekProof,
  ch04_kaizen_sop_lock: Ch04KaizenSopLock,
  ch05_outro: Ch03OutroPmp94,
};

export const Pmp94Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01PdcaSupport;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
