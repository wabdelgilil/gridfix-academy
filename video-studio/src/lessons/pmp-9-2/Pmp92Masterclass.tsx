import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp92DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01AuditEvidence } from './Ch01AuditEvidence';
import { Ch02ComplianceRegister } from './Ch02ComplianceRegister';
import { Ch03FineAvoidanceRoi } from './Ch03FineAvoidanceRoi';
import { Ch04EthicsAndLawChange } from './Ch04EthicsAndLawChange';
import { Ch03OutroPmp92 } from './Ch03OutroPmp92';

const CHAPTERS: Record<string, React.FC> = {
  ch01_audit_evidence: Ch01AuditEvidence,
  ch02_compliance_register: Ch02ComplianceRegister,
  ch03_fine_avoidance_roi: Ch03FineAvoidanceRoi,
  ch04_ethics_and_law_change: Ch04EthicsAndLawChange,
  ch05_outro: Ch03OutroPmp92,
};

export const Pmp92Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01AuditEvidence;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
