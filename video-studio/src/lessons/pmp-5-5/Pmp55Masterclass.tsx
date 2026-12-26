import React from 'react';
import { AbsoluteFill, Audio, Series, staticFile } from 'remotion';
import draftTimings from '../../data/pmp55DraftTimings.json';
import { PMP_THEME } from '../../design/tokens';
import { Ch01WarRoomClash } from './Ch01WarRoomClash';
import { Ch02IntegrationRole } from './Ch02IntegrationRole';
import { Ch03WorkedExample } from './Ch03WorkedExample';
import { Ch02DataInfoReports } from './Ch02DataInfoReports';
import { Ch04OutroPmp55 } from './Ch04OutroPmp55';

const CHAPTERS: Record<string, React.FC> = {
  ch01_hook_clash: Ch01WarRoomClash,
  ch02_integration_role: Ch02IntegrationRole,
  ch03_worked_example: Ch03WorkedExample,
  ch04_data_info_reports: Ch02DataInfoReports,
  ch05_outro: Ch04OutroPmp55,
};

export const Pmp55Masterclass: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg }}>
    <Audio src={staticFile('audio/pmp-batch-sample/pmp-5-5.mp3')} />
    <Series>
      {draftTimings.chapters.map((ch) => {
        const Comp = CHAPTERS[ch.id] ?? Ch01WarRoomClash;
        return (
          <Series.Sequence key={ch.id} durationInFrames={ch.durationFrames}>
            <Comp />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
