import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp63DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01LivingRegister } from './Ch01LivingRegister';
import { Ch02RegisterFields } from './Ch02RegisterFields';
import { Ch02ResidualVsSecondary } from './Ch02ResidualVsSecondary';
import { Ch04RiskChangeLink } from './Ch04RiskChangeLink';
import { Ch03OutroPmp63 } from './Ch03OutroPmp63';

const CHAPTERS: Record<string, React.FC> = {
  ch01_living_register: Ch01LivingRegister,
  ch02_register_fields: Ch02RegisterFields,
  ch03_residual_vs_secondary: Ch02ResidualVsSecondary,
  ch04_risk_change_link: Ch04RiskChangeLink,
  ch05_outro: Ch03OutroPmp63,
};

export const Pmp63Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01LivingRegister;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
