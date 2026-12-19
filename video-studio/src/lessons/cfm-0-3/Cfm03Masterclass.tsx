import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import draftTimings from '../../data/cfm03DraftTimings.json';
import { Ch01HookEqualWeights } from './Ch01HookEqualWeights';
import { Ch02TenDomainsMap } from './Ch02TenDomainsMap';
import { Ch03CurriculumStations } from './Ch03CurriculumStations';
import { Ch04StudyPriorityOrder } from './Ch04StudyPriorityOrder';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookEqualWeights,
  ch02_domains: Ch02TenDomainsMap,
  ch03_stations: Ch03CurriculumStations,
  ch04_priority: Ch04StudyPriorityOrder,
  ch05_outro: Ch05SummaryOutro,
};

export const Cfm03Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Series>
        {draftTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookEqualWeights;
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
