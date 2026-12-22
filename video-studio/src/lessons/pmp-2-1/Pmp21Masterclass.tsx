import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp21DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ServantLeader } from './Ch01ServantLeader';
import { Ch02VisionAlign } from './Ch02VisionAlign';
import { Ch03DirVsCtrl } from './Ch03DirVsCtrl';
import { Ch04Commitment } from './Ch04Commitment';
import { Ch03OutroPmp21 } from './Ch03OutroPmp21';

const CHAPTERS: Record<string, React.FC> = {
  ch01_servant: Ch01ServantLeader,
  ch02_vision: Ch02VisionAlign,
  ch03_dir_ctrl: Ch03DirVsCtrl,
  ch04_commit: Ch04Commitment,
  ch03_outro: Ch03OutroPmp21,
};

export const Pmp21Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01ServantLeader;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
