import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp52MasterTimings.json';
import { Ch01HookSkillsGap } from './Ch01HookSkillsGap';
import { Ch02CompetencyMatrix } from './Ch02CompetencyMatrix';
import { Ch03Kirkpatrick4Levels } from './Ch03Kirkpatrick4Levels';
import { Ch04MultiSkilling } from './Ch04MultiSkilling';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookSkillsGap,
  ch02_matrix: Ch02CompetencyMatrix,
  ch03_kirkpatrick: Ch03Kirkpatrick4Levels,
  ch04_multiskill: Ch04MultiSkilling,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp52Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-5-2-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookSkillsGap;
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
