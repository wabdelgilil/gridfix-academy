import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp43DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01HookEvm } from './Ch01HookEvm';
import { Ch02SCurvePillars } from './Ch02SCurvePillars';
import { Ch03DecisionMatrix } from './Ch03DecisionMatrix';
import { Ch04WarRoomCase } from './Ch04WarRoomCase';
import { Ch05OutroPmp43 } from './Ch05OutroPmp43';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_hook: Ch01HookEvm,
  ch02_scurve: Ch02SCurvePillars,
  ch03_matrix: Ch03DecisionMatrix,
  ch04_warroom: Ch04WarRoomCase,
  ch05_outro: Ch05OutroPmp43,
};

export const Pmp43Masterclass: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
      <Series>
        {draftTimings.chapters.map((ch) => {
          const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01HookEvm;
          return (
            <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
              <Comp />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
