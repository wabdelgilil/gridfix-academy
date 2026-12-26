import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp72DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01WatermelonReport } from './Ch01WatermelonReport';
import { Ch02ThreeQuestions } from './Ch02ThreeQuestions';
import { Ch03WorkedEacForecast } from './Ch03WorkedEacForecast';
import { Ch04ChannelCadence } from './Ch04ChannelCadence';
import { Ch03OutroPmp72 } from './Ch03OutroPmp72';

const CHAPTERS: Record<string, React.FC> = {
  ch01_watermelon_report: Ch01WatermelonReport,
  ch02_three_questions: Ch02ThreeQuestions,
  ch03_worked_eac_forecast: Ch03WorkedEacForecast,
  ch04_channel_cadence: Ch04ChannelCadence,
  ch05_outro: Ch03OutroPmp72,
};

export const Pmp72Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01WatermelonReport;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
