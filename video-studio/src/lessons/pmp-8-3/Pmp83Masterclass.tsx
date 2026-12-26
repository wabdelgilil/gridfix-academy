import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp83DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01BlameVsActionable } from './Ch01BlameVsActionable';
import { Ch02LessonAnatomy } from './Ch02LessonAnatomy';
import { Ch02ContinuousCapture } from './Ch02ContinuousCapture';
import { Ch04GovernanceEmbedding } from './Ch04GovernanceEmbedding';
import { Ch03OutroPmp83 } from './Ch03OutroPmp83';

const CHAPTERS: Record<string, React.FC> = {
  ch01_blame_vs_actionable: Ch01BlameVsActionable,
  ch02_lesson_anatomy: Ch02LessonAnatomy,
  ch03_continuous_capture: Ch02ContinuousCapture,
  ch04_governance_embedding: Ch04GovernanceEmbedding,
  ch05_outro: Ch03OutroPmp83,
};

export const Pmp83Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01BlameVsActionable;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
