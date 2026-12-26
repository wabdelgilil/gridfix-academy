import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp102DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01TimeboxRescue } from './Ch01TimeboxRescue';
import { Ch02Scrum353 } from './Ch02Scrum353';
import { Ch03DodProtection } from './Ch03DodProtection';
import { Ch04RoleBoundaries } from './Ch04RoleBoundaries';
import { Ch03OutroPmp102 } from './Ch03OutroPmp102';

const CHAPTERS: Record<string, React.FC> = {
  ch01_timebox_rescue: Ch01TimeboxRescue,
  ch02_scrum_353: Ch02Scrum353,
  ch03_dod_protection: Ch03DodProtection,
  ch04_role_boundaries: Ch04RoleBoundaries,
  ch05_outro: Ch03OutroPmp102,
};

export const Pmp102Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01TimeboxRescue;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
