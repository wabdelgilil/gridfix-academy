import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import draftTimings from '../../data/cmrp71DraftTimings.json';
import { Ch01HookExamMap } from './Ch01HookExamMap';
import { Ch02EliminationPacing } from './Ch02EliminationPacing';
import { Ch03ProactiveMindset } from './Ch03ProactiveMindset';
import { Ch04DiagnosticReport } from './Ch04DiagnosticReport';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookExamMap,
  ch02_pacing: Ch02EliminationPacing,
  ch03_mindset: Ch03ProactiveMindset,
  ch04_report: Ch04DiagnosticReport,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp71Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Series>
        {draftTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookExamMap;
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
