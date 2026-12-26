import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp71DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01DelegationStandup } from './Ch01DelegationStandup';
import { Ch02MeetingAudit } from './Ch02MeetingAudit';
import { Ch02OutputsDecisionLog } from './Ch02OutputsDecisionLog';
import { Ch04PredictiveVsAgileExec } from './Ch04PredictiveVsAgileExec';
import { Ch03OutroPmp71 } from './Ch03OutroPmp71';

const CHAPTERS: Record<string, React.FC> = {
  ch01_delegation_standup: Ch01DelegationStandup,
  ch02_meeting_audit: Ch02MeetingAudit,
  ch03_outputs_decision_log: Ch02OutputsDecisionLog,
  ch04_predictive_vs_agile: Ch04PredictiveVsAgileExec,
  ch05_outro: Ch03OutroPmp71,
};

export const Pmp71Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01DelegationStandup;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
