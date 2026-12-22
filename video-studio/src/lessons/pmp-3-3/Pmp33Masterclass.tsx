import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import draftTimings from '../../data/pmp33DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01EarlyValue } from './Ch01EarlyValue';
import { Ch02OutroPmp33 } from './Ch02OutroPmp33';

const CHAPTERS: Record<string, React.FC> = { ch01_early: Ch01EarlyValue, ch02_outro: Ch02OutroPmp33 };

export const Pmp33Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Audio src={staticFile('audio/pmp-batch-sample/pmp-3-3.mp3')} />
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01EarlyValue;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
