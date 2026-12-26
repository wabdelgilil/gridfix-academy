import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp101DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01FeedbackSpeed } from './Ch01FeedbackSpeed';
import { Ch02FourValues } from './Ch02FourValues';
import { Ch03TwelvePrinciples } from './Ch03TwelvePrinciples';
import { Ch04LearningTimeRoi } from './Ch04LearningTimeRoi';
import { Ch03OutroPmp101 } from './Ch03OutroPmp101';

const CHAPTERS: Record<string, React.FC> = {
  ch01_feedback_speed: Ch01FeedbackSpeed,
  ch02_four_values: Ch02FourValues,
  ch03_twelve_principles: Ch03TwelvePrinciples,
  ch04_learning_time_roi: Ch04LearningTimeRoi,
  ch05_outro: Ch03OutroPmp101,
};

export const Pmp101Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01FeedbackSpeed;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
