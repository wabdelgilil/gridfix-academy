import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp61MasterTimings.json';
import { Ch01HookCfoLanguage } from './Ch01HookCfoLanguage';
import { Ch02SampGoldenThread } from './Ch02SampGoldenThread';
import { Ch03LccCheaperTrap } from './Ch03LccCheaperTrap';
import { Ch04ErvSmartBudget } from './Ch04ErvSmartBudget';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookCfoLanguage,
  ch02_samp: Ch02SampGoldenThread,
  ch03_lcc: Ch03LccCheaperTrap,
  ch04_erv: Ch04ErvSmartBudget,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp61Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-6-1-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookCfoLanguage;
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
