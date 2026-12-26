import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp73DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01CcbGate } from './Ch01CcbGate';
import { Ch02BaselineSync } from './Ch02BaselineSync';
import { Ch03ImpactRadar } from './Ch03ImpactRadar';
import { Ch04EmergencyPath } from './Ch04EmergencyPath';
import { Ch03OutroPmp73 } from './Ch03OutroPmp73';

const CHAPTERS: Record<string, React.FC> = {
  ch01_ccb_gate: Ch01CcbGate,
  ch02_baseline_sync: Ch02BaselineSync,
  ch03_impact_radar: Ch03ImpactRadar,
  ch04_emergency_path: Ch04EmergencyPath,
  ch05_outro: Ch03OutroPmp73,
};

export const Pmp73Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01CcbGate;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
