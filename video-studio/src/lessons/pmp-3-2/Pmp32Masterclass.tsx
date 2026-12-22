import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import draftTimings from '../../data/pmp32DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ScopeFence } from './Ch01ScopeFence';
import { Ch02OutroPmp32 } from './Ch02OutroPmp32';

const CHAPTERS: Record<string, React.FC> = { ch01_fence: Ch01ScopeFence, ch02_outro: Ch02OutroPmp32 };

export const Pmp32Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Audio src={staticFile('audio/pmp-batch-sample/pmp-3-2.mp3')} />
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01ScopeFence;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
