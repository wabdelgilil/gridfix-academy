import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp44DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ForecastPaths } from './Ch01ForecastPaths';
import { Ch02VarianceControl } from './Ch02VarianceControl';
import { Ch03CorrectiveLoop } from './Ch03CorrectiveLoop';
import { Ch04OutroPmp44 } from './Ch04OutroPmp44';

const CHAPTERS: Record<string, React.FC> = {
  ch01_forecast: Ch01ForecastPaths,
  ch02_actions: Ch02VarianceControl,
  ch03_loop: Ch03CorrectiveLoop,
  ch04_outro: Ch04OutroPmp44,
};

export const Pmp44Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01ForecastPaths;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
