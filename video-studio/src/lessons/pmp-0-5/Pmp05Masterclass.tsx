import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp05DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ThreeGears } from './Ch01ThreeGears';
import { Ch02KanbanBoard } from './Ch02KanbanBoard';
import { Ch03ScrumLoop } from './Ch03ScrumLoop';
import { Ch04ScrumVsKanban } from './Ch04ScrumVsKanban';
import { Ch04OutroPmp05 } from './Ch04OutroPmp05';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_gears: Ch01ThreeGears,
  ch02_kanban: Ch02KanbanBoard,
  ch03_scrum: Ch03ScrumLoop,
  ch04_compare: Ch04ScrumVsKanban,
  ch04_outro: Ch04OutroPmp05,
};

export const Pmp05Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01ThreeGears;
        return (
          <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
