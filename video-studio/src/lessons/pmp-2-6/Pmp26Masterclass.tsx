import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp26DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01CommChannels } from './Ch01CommChannels';
import { Ch02CommMethods } from './Ch02CommMethods';
import { Ch03KnowledgeTransfer } from './Ch03KnowledgeTransfer';
import { Ch02OutroPmp26 } from './Ch02OutroPmp26';

const CHAPTERS: Record<string, React.FC> = {
  ch01_channels: Ch01CommChannels,
  ch02_methods: Ch02CommMethods,
  ch03_knowledge: Ch03KnowledgeTransfer,
  ch04_lessons: Ch03KnowledgeTransfer,
  ch02_outro: Ch02OutroPmp26,
};

export const Pmp26Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01CommChannels;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
