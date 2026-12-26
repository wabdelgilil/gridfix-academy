import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp95DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01PestleTariffs } from './Ch01PestleTariffs';
import { Ch02PestleRadar } from './Ch02PestleRadar';
import { Ch03EsgLifecycleChoice } from './Ch03EsgLifecycleChoice';
import { Ch04GateReassessment } from './Ch04GateReassessment';
import { Ch03OutroPmp95 } from './Ch03OutroPmp95';

const CHAPTERS: Record<string, React.FC> = {
  ch01_pestle_tariffs: Ch01PestleTariffs,
  ch02_pestle_radar: Ch02PestleRadar,
  ch03_esg_lifecycle_choice: Ch03EsgLifecycleChoice,
  ch04_gate_reassessment: Ch04GateReassessment,
  ch05_outro: Ch03OutroPmp95,
};

export const Pmp95Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01PestleTariffs;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
