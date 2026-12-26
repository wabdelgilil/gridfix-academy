import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp103DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01WipLimitFlow } from './Ch01WipLimitFlow';
import { Ch02PullCycleLead } from './Ch02PullCycleLead';
import { Ch03BottleneckSwarming } from './Ch03BottleneckSwarming';
import { Ch04ScrumVsKanban } from './Ch04ScrumVsKanban';
import { Ch03OutroPmp103 } from './Ch03OutroPmp103';

const CHAPTERS: Record<string, React.FC> = {
  ch01_wip_limit_flow: Ch01WipLimitFlow,
  ch02_pull_cycle_lead: Ch02PullCycleLead,
  ch03_bottleneck_swarming: Ch03BottleneckSwarming,
  ch04_scrum_vs_kanban: Ch04ScrumVsKanban,
  ch05_outro: Ch03OutroPmp103,
};

export const Pmp103Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01WipLimitFlow;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
