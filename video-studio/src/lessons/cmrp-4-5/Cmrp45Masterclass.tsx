import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import draftTimings from '../../data/cmrp45DraftTimings.json';
import { Ch01HookFourKpis } from './Ch01HookFourKpis';
import { Ch02WrenchTimeDouble } from './Ch02WrenchTimeDouble';
import { Ch03Pm10PercentRule } from './Ch03Pm10PercentRule';
import { Ch04GuardIndicators } from './Ch04GuardIndicators';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookFourKpis,
  ch02_wrench: Ch02WrenchTimeDouble,
  ch03_pm10: Ch03Pm10PercentRule,
  ch04_guards: Ch04GuardIndicators,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp45Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Series>
        {draftTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookFourKpis;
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
