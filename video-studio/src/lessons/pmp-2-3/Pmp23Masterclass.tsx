import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp23DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ConflictSources } from './Ch01ConflictSources';
import { Ch01ThomasKilmann } from './Ch01ThomasKilmann';
import { Ch03WinWinVsComp } from './Ch03WinWinVsComp';
import { Ch04ForceVsSmooth } from './Ch04ForceVsSmooth';
import { Ch02OutroPmp23 } from './Ch02OutroPmp23';

const CHAPTERS: Record<string, React.FC> = {
  ch01_sources: Ch01ConflictSources,
  ch01_tk: Ch01ThomasKilmann,
  ch03_winwin: Ch03WinWinVsComp,
  ch04_force: Ch04ForceVsSmooth,
  ch02_outro: Ch02OutroPmp23,
};

export const Pmp23Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01ConflictSources;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
