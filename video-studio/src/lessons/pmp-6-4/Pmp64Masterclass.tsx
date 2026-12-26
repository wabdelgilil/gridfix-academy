import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp64DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01RiskVsIssue } from './Ch01RiskVsIssue';
import { Ch02IssueLogWorkflow } from './Ch02IssueLogWorkflow';
import { Ch02EscalationAndRca } from './Ch02EscalationAndRca';
import { Ch04RecurringRca } from './Ch04RecurringRca';
import { Ch03OutroPmp64 } from './Ch03OutroPmp64';

const CHAPTERS: Record<string, React.FC> = {
  ch01_risk_vs_issue: Ch01RiskVsIssue,
  ch02_issue_log_workflow: Ch02IssueLogWorkflow,
  ch03_escalation_and_rca: Ch02EscalationAndRca,
  ch04_recurring_rca: Ch04RecurringRca,
  ch05_outro: Ch03OutroPmp64,
};

export const Pmp64Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01RiskVsIssue;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
