import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp91DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01DecisionMatrix } from './Ch01DecisionMatrix';
import { Ch02GovernanceBalance } from './Ch02GovernanceBalance';
import { Ch03EscalationRoi } from './Ch03EscalationRoi';
import { Ch04AgileGovernance } from './Ch04AgileGovernance';
import { Ch03OutroPmp91 } from './Ch03OutroPmp91';

const CHAPTERS: Record<string, React.FC> = {
  ch01_decision_matrix: Ch01DecisionMatrix,
  ch02_governance_balance: Ch02GovernanceBalance,
  ch03_escalation_roi: Ch03EscalationRoi,
  ch04_agile_governance: Ch04AgileGovernance,
  ch05_outro: Ch03OutroPmp91,
};

export const Pmp91Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01DecisionMatrix;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
