import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp41DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01CpmNetwork } from './Ch01CpmNetwork';
import { Ch02FloatSlack } from './Ch02FloatSlack';
import { Ch03CrashVsFast } from './Ch03CrashVsFast';
import { Ch04OutroPmp41 } from './Ch04OutroPmp41';

const CHAPTERS: Record<string, React.FC> = {
  ch01_cpm: Ch01CpmNetwork,
  ch02_float: Ch02FloatSlack,
  ch03_compress: Ch03CrashVsFast,
  ch04_outro: Ch04OutroPmp41,
};

export const Pmp41Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01CpmNetwork;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
