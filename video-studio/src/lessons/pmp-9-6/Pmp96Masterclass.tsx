import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp96DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01AiBiasHitl } from './Ch01AiBiasHitl';
import { Ch02ThreeHitlThresholds } from './Ch02ThreeHitlThresholds';
import { Ch02EsgMetrics } from './Ch02EsgMetrics';
import { Ch04PrivacyProvenance } from './Ch04PrivacyProvenance';
import { Ch03OutroPmp96 } from './Ch03OutroPmp96';

const CHAPTERS: Record<string, React.FC> = {
  ch01_ai_bias_hitl: Ch01AiBiasHitl,
  ch02_three_hitl_thresholds: Ch02ThreeHitlThresholds,
  ch03_esg_metrics: Ch02EsgMetrics,
  ch04_privacy_provenance: Ch04PrivacyProvenance,
  ch05_outro: Ch03OutroPmp96,
};

export const Pmp96Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01AiBiasHitl;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
