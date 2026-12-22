import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp03DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01DomainsPie } from './Ch01DomainsPie';
import { Ch02Tasks26Map } from './Ch02Tasks26Map';
import { Ch02WaterfallVsAgile } from './Ch02WaterfallVsAgile';
import { Ch03QuestionTypes2026 } from './Ch03QuestionTypes2026';
import { Ch04OutroPmp03 } from './Ch04OutroPmp03';

const CHAPTER_COMPONENTS: Record<string, React.FC> = {
  ch01_pie: Ch01DomainsPie,
  ch02_tasks: Ch02Tasks26Map,
  ch02_mix: Ch02WaterfallVsAgile,
  ch03_formats: Ch03QuestionTypes2026,
  ch04_outro: Ch04OutroPmp03,
};

export const Pmp03Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTER_COMPONENTS[ch.id] ?? Ch01DomainsPie;
        return (
          <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
