import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp43MasterTimings.json';
import { Ch01HookWrenchTime } from './Ch01HookWrenchTime';
import { Ch02PlannerFuture } from './Ch02PlannerFuture';
import { Ch03SixJobPackageItems } from './Ch03SixJobPackageItems';
import { Ch04ReadinessGate } from './Ch04ReadinessGate';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookWrenchTime,
  ch02_planner: Ch02PlannerFuture,
  ch03_six_items: Ch03SixJobPackageItems,
  ch04_gate: Ch04ReadinessGate,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp43Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-4-3-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookWrenchTime;
          return (
            <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
              <Comp />
              {idx > 0 && <Audio src={staticFile('sfx/shutter.wav')} volume={0.14} />}
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
