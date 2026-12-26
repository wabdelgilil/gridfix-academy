import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp75DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01SpiVsCpiTrap } from './Ch01SpiVsCpiTrap';
import { Ch02CorrectiveRemeasure } from './Ch02CorrectiveRemeasure';
import { Ch03WorkedEacShift } from './Ch03WorkedEacShift';
import { Ch04ControlLoopClosure } from './Ch04ControlLoopClosure';
import { Ch03OutroPmp75 } from './Ch03OutroPmp75';

const CHAPTERS: Record<string, React.FC> = {
  ch01_spi_vs_cpi_trap: Ch01SpiVsCpiTrap,
  ch02_corrective_remeasure: Ch02CorrectiveRemeasure,
  ch03_worked_eac_shift: Ch03WorkedEacShift,
  ch04_control_loop_closure: Ch04ControlLoopClosure,
  ch05_outro: Ch03OutroPmp75,
};

export const Pmp75Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01SpiVsCpiTrap;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
