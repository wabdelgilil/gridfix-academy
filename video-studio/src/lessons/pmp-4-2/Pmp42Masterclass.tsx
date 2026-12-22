import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp42DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01EstimateFunnel } from './Ch01EstimateFunnel';
import { Ch02BudgetReserves } from './Ch02BudgetReserves';
import { Ch03CostBaseline } from './Ch03CostBaseline';
import { Ch04OutroPmp42 } from './Ch04OutroPmp42';

const CHAPTERS: Record<string, React.FC> = {
  ch01_estimate: Ch01EstimateFunnel,
  ch02_reserves: Ch02BudgetReserves,
  ch03_baseline: Ch03CostBaseline,
  ch04_outro: Ch04OutroPmp42,
};

export const Pmp42Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01EstimateFunnel;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
