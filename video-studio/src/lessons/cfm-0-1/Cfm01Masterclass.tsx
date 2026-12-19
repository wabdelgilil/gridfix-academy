import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import draftTimings from '../../data/cfm01DraftTimings.json';
import { Ch01HookFmPillar } from './Ch01HookFmPillar';
import { Ch02ScopeFamilies } from './Ch02ScopeFamilies';
import { Ch03FacilityTypes } from './Ch03FacilityTypes';
import { Ch04KpiValueLanguage } from './Ch04KpiValueLanguage';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookFmPillar,
  ch02_scope: Ch02ScopeFamilies,
  ch03_facilities: Ch03FacilityTypes,
  ch04_value: Ch04KpiValueLanguage,
  ch05_outro: Ch05SummaryOutro,
};

export const Cfm01Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Series>
        {draftTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookFmPillar;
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
