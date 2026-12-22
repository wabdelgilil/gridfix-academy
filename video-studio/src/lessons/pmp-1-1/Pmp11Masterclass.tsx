import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import draftTimings from '../../data/pmp11DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01HookParadox } from './Ch01HookParadox';
import { Ch02ElabLens } from './Ch02ElabLens';
import { Ch03FailureTraps } from './Ch03FailureTraps';
import { Ch04OutputVsOutcome } from './Ch04OutputVsOutcome';
import { Ch05BenefitCurve } from './Ch05BenefitCurve';
import { Ch03OutroPmp11 } from './Ch03OutroPmp11';

const CHAPTERS: Record<string, React.FC> = {
  ch01_hook: Ch01HookParadox,
  ch02_elab: Ch02ElabLens,
  ch03_traps: Ch03FailureTraps,
  ch04_outcome: Ch04OutputVsOutcome,
  ch05_benefit: Ch05BenefitCurve,
  ch06_outro: Ch03OutroPmp11,
};

export const Pmp11Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Audio src={staticFile('audio/pmp-batch-sample/pmp-1-1.mp3')} />
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01HookParadox;
        return (
          <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
