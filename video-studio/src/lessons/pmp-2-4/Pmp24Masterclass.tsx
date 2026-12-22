import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp24DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01StakeholderOrbit } from './Ch01StakeholderOrbit';
import { Ch01PowerInterestGrid } from './Ch01PowerInterestGrid';
import { Ch02OutroPmp24 } from './Ch02OutroPmp24';

const CHAPTERS: Record<string, React.FC> = {
  ch01_who: Ch01StakeholderOrbit,
  ch01_grid: Ch01PowerInterestGrid,
  ch03_manage: Ch01PowerInterestGrid,
  ch04_early: Ch01StakeholderOrbit,
  ch02_outro: Ch02OutroPmp24,
};

export const Pmp24Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01StakeholderOrbit;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
