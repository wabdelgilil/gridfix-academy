import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp14DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ApproachSpectrum } from './Ch01ApproachSpectrum';
import { Ch02WaterfallCascade } from './Ch02WaterfallCascade';
import { Ch03HybridMachine } from './Ch03HybridMachine';
import { Ch02Tailoring } from './Ch02Tailoring';
import { Ch03OutroPmp14 } from './Ch03OutroPmp14';

const CHAPTERS: Record<string, React.FC> = {
  ch01_spectrum: Ch01ApproachSpectrum,
  ch02_waterfall: Ch02WaterfallCascade,
  ch03_hybrid: Ch03HybridMachine,
  ch02_tailoring: Ch02Tailoring,
  ch03_outro: Ch03OutroPmp14,
};

export const Pmp14Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01ApproachSpectrum;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
