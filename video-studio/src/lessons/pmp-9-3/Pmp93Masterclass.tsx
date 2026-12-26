import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp93DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01TrainingVsAdoption } from './Ch01TrainingVsAdoption';
import { Ch02KotterResistance } from './Ch02KotterResistance';
import { Ch03ChampionsIncentives } from './Ch03ChampionsIncentives';
import { Ch04BehaviorMeasurement } from './Ch04BehaviorMeasurement';
import { Ch03OutroPmp93 } from './Ch03OutroPmp93';

const CHAPTERS: Record<string, React.FC> = {
  ch01_training_vs_adoption: Ch01TrainingVsAdoption,
  ch02_kotter_resistance: Ch02KotterResistance,
  ch03_champions_incentives: Ch03ChampionsIncentives,
  ch04_behavior_measurement: Ch04BehaviorMeasurement,
  ch05_outro: Ch03OutroPmp93,
};

export const Pmp93Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01TrainingVsAdoption;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
