import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp51MasterTimings.json';
import { Ch01HookRaci } from './Ch01HookRaci';
import { Ch02Structures } from './Ch02Structures';
import { Ch03SharedOwnership } from './Ch03SharedOwnership';
import { Ch04SpanOfControl } from './Ch04SpanOfControl';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookRaci,
  ch02_structures: Ch02Structures,
  ch03_ownership: Ch03SharedOwnership,
  ch04_span: Ch04SpanOfControl,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp51Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-5-1-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookRaci;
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
