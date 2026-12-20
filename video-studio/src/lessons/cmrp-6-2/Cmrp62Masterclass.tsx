import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp62MasterTimings.json';
import { Ch01HookBscLens } from './Ch01HookBscLens';
import { Ch02LeadingVsLagging } from './Ch02LeadingVsLagging';
import { Ch03MtbfMttrAvail } from './Ch03MtbfMttrAvail';
import { Ch04PencilWhipping } from './Ch04PencilWhipping';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookBscLens,
  ch02_leading: Ch02LeadingVsLagging,
  ch03_mtbf: Ch03MtbfMttrAvail,
  ch04_pencil: Ch04PencilWhipping,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp62Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-6-2-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookBscLens;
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
