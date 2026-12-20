import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp63MasterTimings.json';
import { Ch01HookEhsSummit } from './Ch01HookEhsSummit';
import { Ch02Hierarchy5Tiers } from './Ch02Hierarchy5Tiers';
import { Ch03AlarpRiskMatrix } from './Ch03AlarpRiskMatrix';
import { Ch04MocRikLoto } from './Ch04MocRikLoto';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookEhsSummit,
  ch02_hierarchy: Ch02Hierarchy5Tiers,
  ch03_alarp: Ch03AlarpRiskMatrix,
  ch04_moc: Ch04MocRikLoto,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp63Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-6-3-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookEhsSummit;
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
