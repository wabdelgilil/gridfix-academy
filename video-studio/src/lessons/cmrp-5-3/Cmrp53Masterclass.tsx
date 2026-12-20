import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp53MasterTimings.json';
import { Ch01HookCultureTrap } from './Ch01HookCultureTrap';
import { Ch02Kotter8Steps } from './Ch02Kotter8Steps';
import { Ch03AdkarIndividual } from './Ch03AdkarIndividual';
import { Ch04OdrJCurve } from './Ch04OdrJCurve';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookCultureTrap,
  ch02_kotter: Ch02Kotter8Steps,
  ch03_adkar: Ch03AdkarIndividual,
  ch04_odr: Ch04OdrJCurve,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp53Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-5-3-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookCultureTrap;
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
