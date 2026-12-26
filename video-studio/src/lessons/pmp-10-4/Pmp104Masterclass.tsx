import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp104DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01HybridBoundary } from './Ch01HybridBoundary';
import { Ch02ScalingSafeLess } from './Ch02ScalingSafeLess';
import { Ch03HybridCostSavings } from './Ch03HybridCostSavings';
import { Ch04CrossTeamSync } from './Ch04CrossTeamSync';
import { Ch03OutroPmp104 } from './Ch03OutroPmp104';

const CHAPTERS: Record<string, React.FC> = {
  ch01_hybrid_boundary: Ch01HybridBoundary,
  ch02_scaling_safe_less: Ch02ScalingSafeLess,
  ch03_hybrid_cost_savings: Ch03HybridCostSavings,
  ch04_cross_team_sync: Ch04CrossTeamSync,
  ch05_outro: Ch03OutroPmp104,
};

export const Pmp104Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01HybridBoundary;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
