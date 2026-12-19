import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import { EDITORIAL } from '../../design/tokens';
import masterTimings from '../../data/cmrp41MasterTimings.json';
import { Ch01HookCmmsRule } from './Ch01HookCmmsRule';
import { Ch02SixStagesFlow } from './Ch02SixStagesFlow';
import { Ch03PlannerVsScheduler } from './Ch03PlannerVsScheduler';
import { Ch04FeedbackClosure } from './Ch04FeedbackClosure';
import { Ch05SummaryOutro } from './Ch05SummaryOutro';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookCmmsRule,
  ch02_stages: Ch02SixStagesFlow,
  ch03_roles: Ch03PlannerVsScheduler,
  ch04_feedback: Ch04FeedbackClosure,
  ch05_outro: Ch05SummaryOutro,
};

export const Cmrp41Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-4-1-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookCmmsRule;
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
