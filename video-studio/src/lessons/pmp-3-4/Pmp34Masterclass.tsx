import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import draftTimings from '../../data/pmp34DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01ValidateVsControl } from './Ch01ValidateVsControl';
import { Ch02OutroPmp34 } from './Ch02OutroPmp34';

const CHAPTERS: Record<string, React.FC> = { ch01_validate: Ch01ValidateVsControl, ch02_outro: Ch02OutroPmp34 };

export const Pmp34Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Audio src={staticFile('audio/pmp-batch-sample/pmp-3-4.mp3')} />
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01ValidateVsControl;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
