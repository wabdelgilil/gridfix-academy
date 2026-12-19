import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp42MasterTimings.json';
import { Ch01HookLoudestVoice } from './Ch01HookLoudestVoice';
import { Ch02RimeFormula } from './Ch02RimeFormula';
import { Ch03FourTiersBreakIn } from './Ch03FourTiersBreakIn';
import { Ch04BacklogWeeks } from './Ch04BacklogWeeks';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookLoudestVoice,
  ch02_formula: Ch02RimeFormula,
  ch03_tiers: Ch03FourTiersBreakIn,
  ch04_backlog: Ch04BacklogWeeks,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp42Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-4-2-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookLoudestVoice;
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
