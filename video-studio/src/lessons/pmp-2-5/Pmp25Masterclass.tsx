import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp25DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01EngagementBridge } from './Ch01EngagementBridge';
import { Ch02RegisterFile } from './Ch02RegisterFile';
import { Ch03ExpectationNeg } from './Ch03ExpectationNeg';
import { Ch02OutroPmp25 } from './Ch02OutroPmp25';

const CHAPTERS: Record<string, React.FC> = {
  ch01_bridge: Ch01EngagementBridge,
  ch02_register: Ch02RegisterFile,
  ch03_neg: Ch03ExpectationNeg,
  ch04_track: Ch02RegisterFile,
  ch02_outro: Ch02OutroPmp25,
};

export const Pmp25Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01EngagementBridge;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
