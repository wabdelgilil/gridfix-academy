import React from 'react';
import { AbsoluteFill, Audio, Sequence, Series, staticFile, useCurrentFrame } from 'remotion';
import draftTimings from '../../data/cmrp24V3DraftTimings.json';
import { EDITORIAL } from '../../design/tokens';
import { ProgressHairline, ShutterReveal } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';
import { Ch01HookTenPumps } from './Ch01HookTenPumps';
import { Ch02WeibullBetaZones } from './Ch02WeibullBetaZones';
import { Ch03EtaSurvivalB10 } from './Ch03EtaSurvivalB10';
import { Ch04AvailabilityTurbine } from './Ch04AvailabilityTurbine';
import { Ch05MaintenanceMixScada } from './Ch05MaintenanceMixScada';
import { Ch06ExamChallenge } from './Ch06ExamChallenge';
import { Ch07SummaryOutro } from './Ch07SummaryOutro';

export interface Cmrp24V3Props {
  lang?: VideoLang;
}

function renderChapter(
  id: string,
  lang: VideoLang,
  subBeats?: Record<string, number>,
): React.ReactNode {
  switch (id) {
    case 'ch01_hook':
      return <Ch01HookTenPumps lang={lang} subBeats={subBeats} />;
    case 'ch02_beta_zones':
      return <Ch02WeibullBetaZones lang={lang} subBeats={subBeats} />;
    case 'ch03_eta_survival':
      return <Ch03EtaSurvivalB10 lang={lang} subBeats={subBeats} />;
    case 'ch04_availability_levers':
      return <Ch04AvailabilityTurbine lang={lang} subBeats={subBeats} />;
    case 'ch05_maintenance_mix':
      return (
        <ShutterReveal>
          <Ch05MaintenanceMixScada lang={lang} subBeats={subBeats} />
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

export const Cmrp24V3Masterclass: React.FC<Cmrp24V3Props> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();

  const activeChapter = draftTimings.chapters.find(
    (ch) => frame >= ch.startFrame && frame < ch.startFrame + ch.durationFrames,
  );
  const isScadaNow = activeChapter?.mode === 'scada';

  const examChapter = draftTimings.chapters.find((ch) => ch.id === 'ch06_exam_challenge');
  const countdownGlobalStart =
    (examChapter?.startFrame ?? 18000) + (examChapter?.subBeats?.countdown ?? 1030);
  const revealGlobalStart =
    (examChapter?.startFrame ?? 18000) + (examChapter?.subBeats?.reveal ?? 1310);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      {/* Visuals-first draft mode: narration audio attaches cleanly once local VoiceTut TTS is generated */}
      <Series>
        {draftTimings.chapters.map((ch, idx) => {
          const usesWipe = ch.id === 'ch05_maintenance_mix' || ch.id === 'ch06_exam_challenge';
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

      {/* Subtle SFX ticks during the 3-second CMRP exam challenge countdown + chime on answer reveal */}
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
