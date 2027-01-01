import React from 'react';
import { AbsoluteFill, Audio, Sequence, Series, staticFile, useCurrentFrame } from 'remotion';
import draftTimings from '../../data/cmrp21V3DraftTimings.json';
import { EDITORIAL } from '../../design/tokens';
import { ProgressHairline, ShutterReveal } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';
import { Ch01HookErTriage } from './Ch01HookErTriage';
import { Ch02ParetoSpares } from './Ch02ParetoSpares';
import { Ch03RiskMatrixSafety } from './Ch03RiskMatrixSafety';
import { Ch04RedundancyRime } from './Ch04RedundancyRime';
import { Ch05ScadaRedundancyLab } from './Ch05ScadaRedundancyLab';
import { Ch06ExamChallenge } from './Ch06ExamChallenge';
import { Ch07SummaryOutro } from './Ch07SummaryOutro';

export interface Cmrp21V3Props {
  lang?: VideoLang;
}

function renderChapter(
  id: string,
  lang: VideoLang,
  subBeats?: Record<string, number>,
): React.ReactNode {
  switch (id) {
    case 'ch01_hook_triage':
      return <Ch01HookErTriage lang={lang} subBeats={subBeats} />;
    case 'ch02_pareto_spares':
      return <Ch02ParetoSpares lang={lang} subBeats={subBeats} />;
    case 'ch03_risk_matrix_safety':
      return <Ch03RiskMatrixSafety lang={lang} subBeats={subBeats} />;
    case 'ch04_redundancy_rime':
      return <Ch04RedundancyRime lang={lang} subBeats={subBeats} />;
    case 'ch05_scada_redundancy_lab':
      return (
        <ShutterReveal>
          <Ch05ScadaRedundancyLab lang={lang} subBeats={subBeats} />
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

export const Cmrp21V3Masterclass: React.FC<Cmrp21V3Props> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();

  const activeChapter = draftTimings.chapters.find(
    (ch) => frame >= ch.startFrame && frame < ch.startFrame + ch.durationFrames,
  );
  const isScadaNow = activeChapter?.mode === 'scada';

  const examChapter = draftTimings.chapters.find((ch) => ch.id === 'ch06_exam_challenge');
  const countdownGlobalStart =
    (examChapter?.startFrame ?? 16650) + (examChapter?.subBeats?.countdown ?? 1080);
  const revealGlobalStart =
    (examChapter?.startFrame ?? 16650) + (examChapter?.subBeats?.reveal ?? 1350);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Series>
        {draftTimings.chapters.map((ch, idx) => {
          const usesWipe =
            ch.id === 'ch05_scada_redundancy_lab' || ch.id === 'ch06_exam_challenge';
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
