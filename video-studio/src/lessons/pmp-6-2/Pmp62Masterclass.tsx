import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp62DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01HookResponseChoice } from './Ch01HookResponseChoice';
import { Ch01ThreatStrategies } from './Ch01ThreatStrategies';
import { Ch03WorkedEmvComparison } from './Ch03WorkedEmvComparison';
import { Ch02OpportunityStrategies } from './Ch02OpportunityStrategies';
import { Ch03OutroPmp62 } from './Ch03OutroPmp62';

const CHAPTERS: Record<string, React.FC> = {
  ch01_hook_response_choice: Ch01HookResponseChoice,
  ch02_threat_strategies: Ch01ThreatStrategies,
  ch03_worked_emv_comparison: Ch03WorkedEmvComparison,
  ch04_opportunity_strategies: Ch02OpportunityStrategies,
  ch05_outro: Ch03OutroPmp62,
};

export const Pmp62Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01HookResponseChoice;
        return (
          <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
