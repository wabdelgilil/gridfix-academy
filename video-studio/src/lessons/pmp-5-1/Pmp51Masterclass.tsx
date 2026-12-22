import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp51DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01LevelingVsSmoothing } from './Ch01LevelingVsSmoothing';
import { Ch02ResourceCalendar } from './Ch02ResourceCalendar';
import { Ch03OutroPmp51 } from './Ch03OutroPmp51';

const CHAPTERS: Record<string, React.FC> = {
  ch01_level_smooth: Ch01LevelingVsSmoothing,
  ch02_calendar: Ch02ResourceCalendar,
  ch03_outro: Ch03OutroPmp51,
};

export const Pmp51Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01LevelingVsSmoothing;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
