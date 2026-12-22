import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp53DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01CoqIceberg } from './Ch01CoqIceberg';
import { Ch02CoqChart } from './Ch02CoqChart';
import { Ch03OutroPmp53 } from './Ch03OutroPmp53';

const CHAPTERS: Record<string, React.FC> = {
  ch01_coq_iceberg: Ch01CoqIceberg,
  ch02_coq_curve: Ch02CoqChart,
  ch03_outro: Ch03OutroPmp53,
};

export const Pmp53Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01CoqIceberg;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
