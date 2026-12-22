import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp22DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01TuckmanWave } from './Ch01TuckmanWave';
import { Ch02TeamCharter } from './Ch02TeamCharter';
import { Ch02RaciRule } from './Ch02RaciRule';
import { Ch04PerfFeedback } from './Ch04PerfFeedback';
import { Ch03OutroPmp22 } from './Ch03OutroPmp22';

const CHAPTERS: Record<string, React.FC> = {
  ch01_tuckman: Ch01TuckmanWave,
  ch02_charter: Ch02TeamCharter,
  ch02_raci: Ch02RaciRule,
  ch04_perf: Ch04PerfFeedback,
  ch03_outro: Ch03OutroPmp22,
};

export const Pmp22Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01TuckmanWave;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
