import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp54DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01QaVsQc } from './Ch01QaVsQc';
import { Ch02Fishbone } from './Ch02Fishbone';
import { Ch03OutroPmp54 } from './Ch03OutroPmp54';

const CHAPTERS: Record<string, React.FC> = {
  ch01_qa_qc: Ch01QaVsQc,
  ch02_fishbone: Ch02Fishbone,
  ch03_outro: Ch03OutroPmp54,
};

export const Pmp54Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01QaVsQc;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
