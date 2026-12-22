import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp02DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01EligibilityGate } from './Ch01EligibilityGate';
import { Ch02DegreePaths } from './Ch02DegreePaths';
import { Ch02TenYearWindow } from './Ch02TenYearWindow';
import { Ch03AuditProcess } from './Ch03AuditProcess';
import { Ch04OutroPmp02 } from './Ch04OutroPmp02';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_gate: Ch01EligibilityGate,
  ch02_paths: Ch02DegreePaths,
  ch02_window: Ch02TenYearWindow,
  ch03_audit: Ch03AuditProcess,
  ch04_outro: Ch04OutroPmp02,
};

export const Pmp02Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01EligibilityGate;
        return (
          <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
