import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import draftTimings from '../../data/pmp31DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01WbsTree } from './Ch01WbsTree';
import { Ch02OutroPmp31 } from './Ch02OutroPmp31';

const CHAPTERS: Record<string, React.FC> = { ch01_wbs: Ch01WbsTree, ch02_outro: Ch02OutroPmp31 };

export const Pmp31Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Audio src={staticFile('audio/pmp-batch-sample/pmp-3-1.mp3')} />
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01WbsTree;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
