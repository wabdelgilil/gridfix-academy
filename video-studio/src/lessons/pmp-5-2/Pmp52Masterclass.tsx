import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import draftTimings from '../../data/pmp52DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01MakeOrBuy } from './Ch01MakeOrBuy';
import { Ch02ContractSpectrum } from './Ch02ContractSpectrum';
import { Ch03OutroPmp52 } from './Ch03OutroPmp52';

const CHAPTERS: Record<string, React.FC> = {
  ch01_make_buy: Ch01MakeOrBuy,
  ch02_contracts: Ch02ContractSpectrum,
  ch03_outro: Ch03OutroPmp52,
};

export const Pmp52Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01MakeOrBuy;
        return <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
