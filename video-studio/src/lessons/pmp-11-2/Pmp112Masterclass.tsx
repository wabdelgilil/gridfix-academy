import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp112DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01WeightedGap } from './Ch01WeightedGap';
import { Ch02ActionPlanClose } from './Ch02ActionPlanClose';
import { Ch03DomainComparison } from './Ch03DomainComparison';
import { Ch04ReadyToPass } from './Ch04ReadyToPass';
import { Ch03OutroPmp112 } from './Ch03OutroPmp112';

const CHAPTERS: Record<string, React.FC> = {
  ch01_weighted_gap: Ch01WeightedGap,
  ch02_action_plan_close: Ch02ActionPlanClose,
  ch03_domain_comparison: Ch03DomainComparison,
  ch04_ready_to_pass: Ch04ReadyToPass,
  ch05_outro: Ch03OutroPmp112,
};

export const Pmp112Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01WeightedGap;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
