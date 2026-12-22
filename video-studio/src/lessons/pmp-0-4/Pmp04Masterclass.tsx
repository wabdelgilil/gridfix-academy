import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp04DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01Clock240 } from './Ch01Clock240';
import { Ch02FlagTriage } from './Ch02FlagTriage';
import { Ch03BreaksEnergy } from './Ch03BreaksEnergy';
import { Ch03Mountain12Weeks } from './Ch03Mountain12Weeks';
import { Ch04OutroPmp04 } from './Ch04OutroPmp04';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_clock: Ch01Clock240,
  ch02_flag: Ch02FlagTriage,
  ch03_breaks: Ch03BreaksEnergy,
  ch03_climb: Ch03Mountain12Weeks,
  ch04_outro: Ch04OutroPmp04,
};

export const Pmp04Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01Clock240;
        return (
          <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
