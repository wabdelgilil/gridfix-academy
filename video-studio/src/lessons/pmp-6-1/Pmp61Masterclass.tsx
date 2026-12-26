import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp61DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01SingleSupplierRisk } from './Ch01SingleSupplierRisk';
import { Ch02QualitativeMatrix } from './Ch02QualitativeMatrix';
import { Ch02QualitativeVsEmv } from './Ch02QualitativeVsEmv';
import { Ch04RiskRegisterAnatomy } from './Ch04RiskRegisterAnatomy';
import { Ch03OutroPmp61 } from './Ch03OutroPmp61';

const CHAPTERS: Record<string, React.FC> = {
  ch01_single_supplier_risk: Ch01SingleSupplierRisk,
  ch02_qualitative_matrix: Ch02QualitativeMatrix,
  ch03_qualitative_vs_emv: Ch02QualitativeVsEmv,
  ch04_risk_register_anatomy: Ch04RiskRegisterAnatomy,
  ch05_outro: Ch03OutroPmp61,
};

export const Pmp61Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01SingleSupplierRisk;
        return (
          <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
