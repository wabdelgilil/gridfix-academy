import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp01DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ProjVsOps } from './Ch01ProjVsOps';
import { Ch02Hierarchy } from './Ch02Hierarchy';
import { Ch03OutputVsOutcome } from './Ch03OutputVsOutcome';
import { Ch04LifecycleFlow } from './Ch04LifecycleFlow';
import { Ch05OutroPmp01 } from './Ch05OutroPmp01';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_proj_ops: Ch01ProjVsOps,
  ch02_hierarchy: Ch02Hierarchy,
  ch03_value: Ch03OutputVsOutcome,
  ch04_lifecycle: Ch04LifecycleFlow,
  ch05_outro: Ch05OutroPmp01,
};

export const Pmp01Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
      <Series>
        {draftTimings.chapters.map((ch) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01ProjVsOps;
          return (
            <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
              <Comp />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
