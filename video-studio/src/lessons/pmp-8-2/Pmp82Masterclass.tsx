import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp82DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01AdoptionGap } from './Ch01AdoptionGap';
import { Ch02FourReadinessPillars } from './Ch02FourReadinessPillars';
import { Ch03TransitionMonitoring } from './Ch03TransitionMonitoring';
import { Ch04HandoverVsClosing } from './Ch04HandoverVsClosing';
import { Ch03OutroPmp82 } from './Ch03OutroPmp82';

const CHAPTERS: Record<string, React.FC> = {
  ch01_adoption_gap: Ch01AdoptionGap,
  ch02_four_readiness_pillars: Ch02FourReadinessPillars,
  ch03_transition_monitoring: Ch03TransitionMonitoring,
  ch04_handover_vs_closing: Ch04HandoverVsClosing,
  ch05_outro: Ch03OutroPmp82,
};

export const Pmp82Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01AdoptionGap;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
