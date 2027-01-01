import React from 'react';
import { AbsoluteFill, Audio, Sequence, Series, staticFile, useCurrentFrame } from 'remotion';
import draftTimings from '../../data/cmrp31V3DraftTimings.json';
import { EDITORIAL } from '../../design/tokens';
import { ProgressHairline, ShutterReveal } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';
import { Ch01HookHighwayBridge } from './Ch01HookHighwayBridge';
import { Ch02BottlingConveyor } from './Ch02BottlingConveyor';
import { Ch03FiveFocusingSteps } from './Ch03FiveFocusingSteps';
import { Ch04DrumBufferRope } from './Ch04DrumBufferRope';
import { Ch05MaintenanceRoiScadaLab } from './Ch05MaintenanceRoiScadaLab';
import { Ch06ExamChallenge } from './Ch06ExamChallenge';
import { Ch07SummaryOutro } from './Ch07SummaryOutro';

export interface Cmrp31V3Props {
  lang?: VideoLang;
}

function renderChapter(
  id: string,
  lang: VideoLang,
  subBeats?: Record<string, number>,
): React.ReactNode {
  switch (id) {
    case 'ch01_hook':
      return <Ch01HookHighwayBridge lang={lang} subBeats={subBeats} />;
    case 'ch02_conveyor':
      return <Ch02BottlingConveyor lang={lang} subBeats={subBeats} />;
    case 'ch03_five_steps':
      return <Ch03FiveFocusingSteps lang={lang} subBeats={subBeats} />;
    case 'ch04_dbr':
      return <Ch04DrumBufferRope lang={lang} subBeats={subBeats} />;
    case 'ch05_roi_scada':
      return (
        <ShutterReveal>
          <Ch05MaintenanceRoiScadaLab lang={lang} subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch06_exam_challenge':
      return (
        <ShutterReveal>
          <Ch06ExamChallenge lang={lang} subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch07_outro':
      return <Ch07SummaryOutro lang={lang} subBeats={subBeats} />;
    default:
      return null;
  }
}

export const Cmrp31V3Masterclass: React.FC<Cmrp31V3Props> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();

  const activeChapter = draftTimings.chapters.find(
    (ch) => frame >= ch.startFrame && frame < ch.startFrame + ch.durationFrames,
  );
  const isScadaNow = activeChapter?.mode === 'scada';

  const examChapter = draftTimings.chapters.find((ch) => ch.id === 'ch06_exam_challenge');
  const countdownGlobalStart =
    (examChapter?.startFrame ?? 17550) + (examChapter?.subBeats?.countdown ?? 1080);
  const revealGlobalStart =
    (examChapter?.startFrame ?? 17550) + (examChapter?.subBeats?.reveal ?? 1320);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Series>
        {draftTimings.chapters.map((ch, idx) => {
          const usesWipe = ch.id === 'ch05_roi_scada' || ch.id === 'ch06_exam_challenge';
          return (
            <Series.Sequence
              key={ch.id}
              offset={usesWipe ? -24 : 0}
              durationInFrames={ch.durationFrames + (usesWipe ? 24 : 0)}
            >
              {renderChapter(
                ch.id,
                lang,
                Object.fromEntries(
                  Object.entries(ch.subBeats ?? {}).filter(([, v]) => typeof v === 'number'),
                ) as Record<string, number>,
              )}
              {idx > 0 && <Audio src={staticFile('sfx/shutter.wav')} volume={0.14} />}
            </Series.Sequence>
          );
        })}
      </Series>

      {[0, 30, 60].map((offset) => (
        <Sequence key={offset} from={countdownGlobalStart + offset} durationInFrames={18}>
          <Audio src={staticFile('sfx/tick.wav')} volume={0.22} />
        </Sequence>
      ))}
      <Sequence from={revealGlobalStart} durationInFrames={45}>
        <Audio src={staticFile('sfx/chime.wav')} volume={0.2} />
      </Sequence>

      <ProgressHairline isScada={isScadaNow} />
    </AbsoluteFill>
  );
};
