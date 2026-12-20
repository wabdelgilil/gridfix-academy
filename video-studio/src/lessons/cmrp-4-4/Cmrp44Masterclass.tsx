import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp44MasterTimings.json';
import { Ch01HookScheduleContract } from './Ch01HookScheduleContract';
import { Ch02NetCapacity100 } from './Ch02NetCapacity100';
import { Ch03ComplianceByName } from './Ch03ComplianceByName';
import { Ch04WeeklyCycleTimeline } from './Ch04WeeklyCycleTimeline';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookScheduleContract,
  ch02_capacity: Ch02NetCapacity100,
  ch03_compliance: Ch03ComplianceByName,
  ch04_cycle: Ch04WeeklyCycleTimeline,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp44Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-4-4-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookScheduleContract;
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
