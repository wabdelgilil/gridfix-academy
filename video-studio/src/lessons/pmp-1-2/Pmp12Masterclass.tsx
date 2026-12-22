import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp12DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ValueParadox } from './Ch01ValueParadox';
import { Ch01ValuePentagon } from './Ch01ValuePentagon';
import { Ch03ValueFormula } from './Ch03ValueFormula';
import { Ch04BenefitsOwner } from './Ch04BenefitsOwner';
import { Ch02PostClosureBenefits } from './Ch02PostClosureBenefits';
import { Ch03OutroPmp12 } from './Ch03OutroPmp12';

const CHAPTERS: Record<string, React.FC> = {
  ch01_paradox: Ch01ValueParadox,
  ch02_pentagon: Ch01ValuePentagon,
  ch03_formula: Ch03ValueFormula,
  ch04_owner: Ch04BenefitsOwner,
  ch05_curve: Ch02PostClosureBenefits,
  ch06_outro: Ch03OutroPmp12,
};

export const Pmp12Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01ValueParadox;
        return (
          <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
