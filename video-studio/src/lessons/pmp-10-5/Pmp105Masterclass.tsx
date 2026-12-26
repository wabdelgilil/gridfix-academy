import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp105DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01BurnupExposesCreep } from './Ch01BurnupExposesCreep';
import { Ch02VelocityNotWeapon } from './Ch02VelocityNotWeapon';
import { Ch03WorkedVelocityDrop } from './Ch03WorkedVelocityDrop';
import { Ch04FlowThroughput } from './Ch04FlowThroughput';
import { Ch03OutroPmp105 } from './Ch03OutroPmp105';

const CHAPTERS: Record<string, React.FC> = {
  ch01_burnup_exposes_creep: Ch01BurnupExposesCreep,
  ch02_velocity_not_weapon: Ch02VelocityNotWeapon,
  ch03_worked_velocity_drop: Ch03WorkedVelocityDrop,
  ch04_flow_throughput: Ch04FlowThroughput,
  ch05_outro: Ch03OutroPmp105,
};

export const Pmp105Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01BurnupExposesCreep;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
