import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp84DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01BenefitGapDisbenefit } from './Ch01BenefitGapDisbenefit';
import { Ch02SevenColumnPlan } from './Ch02SevenColumnPlan';
import { Ch03PostHandoverReview } from './Ch03PostHandoverReview';
import { Ch04ProtectTargetRule } from './Ch04ProtectTargetRule';
import { Ch03OutroPmp84 } from './Ch03OutroPmp84';

const CHAPTERS: Record<string, React.FC> = {
  ch01_benefit_gap_disbenefit: Ch01BenefitGapDisbenefit,
  ch02_seven_column_plan: Ch02SevenColumnPlan,
  ch03_post_handover_review: Ch03PostHandoverReview,
  ch04_protect_target_rule: Ch04ProtectTargetRule,
  ch05_outro: Ch03OutroPmp84,
};

export const Pmp84Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01BenefitGapDisbenefit;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
