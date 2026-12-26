import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp111DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ExamBlueprint } from './Ch01ExamBlueprint';
import { Ch02MockJump } from './Ch02MockJump';
import { Ch03Pacing80s } from './Ch03Pacing80s';
import { Ch04ErrorClassification } from './Ch04ErrorClassification';
import { Ch03OutroPmp111 } from './Ch03OutroPmp111';

const CHAPTERS: Record<string, React.FC> = {
  ch01_exam_blueprint: Ch01ExamBlueprint,
  ch02_mock_jump: Ch02MockJump,
  ch03_pacing_80s: Ch03Pacing80s,
  ch04_error_classification: Ch04ErrorClassification,
  ch05_outro: Ch03OutroPmp111,
};

export const Pmp111Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01ExamBlueprint;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
