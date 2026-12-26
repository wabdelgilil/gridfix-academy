import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp74DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01VanityVsActionable } from './Ch01VanityVsActionable';
import { Ch02TrendThreshold } from './Ch02TrendThreshold';
import { Ch03ActivityVsOutcome } from './Ch03ActivityVsOutcome';
import { Ch04KpiOwnershipLoop } from './Ch04KpiOwnershipLoop';
import { Ch03OutroPmp74 } from './Ch03OutroPmp74';

const CHAPTERS: Record<string, React.FC> = {
  ch01_vanity_vs_actionable: Ch01VanityVsActionable,
  ch02_trend_threshold: Ch02TrendThreshold,
  ch03_activity_vs_outcome: Ch03ActivityVsOutcome,
  ch04_kpi_ownership_loop: Ch04KpiOwnershipLoop,
  ch05_outro: Ch03OutroPmp74,
};

export const Pmp74Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01VanityVsActionable;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
