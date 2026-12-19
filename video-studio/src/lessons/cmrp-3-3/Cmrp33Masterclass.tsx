import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp33MasterTimings.json';
import { Ch01HookShaftBreak } from './Ch01HookShaftBreak';
import { Ch02ThreeLevels } from './Ch02ThreeLevels';
import { Ch03Fishbone6Ms } from './Ch03Fishbone6Ms';
import { Ch04FiveWhysTriggers } from './Ch04FiveWhysTriggers';
import { Ch05InstitutionalizeOutro } from './Ch05InstitutionalizeOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookShaftBreak,
  ch02_levels: Ch02ThreeLevels,
  ch03_fishbone: Ch03Fishbone6Ms,
  ch04_whys: Ch04FiveWhysTriggers,
  ch05_outro: Ch05InstitutionalizeOutro,
};

export const Cmrp33Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-3-3-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookShaftBreak;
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
