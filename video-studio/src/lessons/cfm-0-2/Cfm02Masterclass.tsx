import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import draftTimings from '../../data/cfm02DraftTimings.json';
import { Ch01HookCfmStandard } from './Ch01HookCfmStandard';
import { Ch02EligibilityPaths } from './Ch02EligibilityPaths';
import { Ch03ExamStructure } from './Ch03ExamStructure';
import { Ch04CampEthicsRenewal } from './Ch04CampEthicsRenewal';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookCfmStandard,
  ch02_eligibility: Ch02EligibilityPaths,
  ch03_exam: Ch03ExamStructure,
  ch04_ethics: Ch04CampEthicsRenewal,
  ch05_outro: Ch05SummaryOutro,
};

export const Cfm02Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Series>
        {draftTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookCfmStandard;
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
