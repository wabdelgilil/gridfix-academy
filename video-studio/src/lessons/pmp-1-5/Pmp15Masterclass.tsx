import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp15DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01GovernanceLadder } from './Ch01GovernanceLadder';
import { Ch02SponsorVsPm } from './Ch02SponsorVsPm';
import { Ch03EscalationFlow } from './Ch03EscalationFlow';
import { Ch02BalanceScale } from './Ch02BalanceScale';
import { Ch03OutroPmp15 } from './Ch03OutroPmp15';

const CHAPTERS: Record<string, React.FC> = {
  ch01_ladder: Ch01GovernanceLadder,
  ch02_roles: Ch02SponsorVsPm,
  ch03_escalate: Ch03EscalationFlow,
  ch02_balance: Ch02BalanceScale,
  ch03_outro: Ch03OutroPmp15,
};

export const Pmp15Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01GovernanceLadder;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
