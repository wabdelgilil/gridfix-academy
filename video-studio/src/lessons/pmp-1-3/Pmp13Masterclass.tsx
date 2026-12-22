import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp13DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01PhaseGates } from './Ch01PhaseGates';
import { Ch02ConeUncertainty } from './Ch02ConeUncertainty';
import { Ch03InitVsPlan } from './Ch03InitVsPlan';
import { Ch04ExecVsMc } from './Ch04ExecVsMc';
import { Ch03OutroPmp13 } from './Ch03OutroPmp13';

const CHAPTERS: Record<string, React.FC> = {
  ch01_gates: Ch01PhaseGates,
  ch02_cone: Ch02ConeUncertainty,
  ch03_init_plan: Ch03InitVsPlan,
  ch04_exec_mc: Ch04ExecVsMc,
  ch03_outro: Ch03OutroPmp13,
};

export const Pmp13Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01PhaseGates;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
