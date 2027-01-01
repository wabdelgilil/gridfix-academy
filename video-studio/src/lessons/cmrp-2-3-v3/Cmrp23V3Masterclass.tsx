import React from 'react';
import { AbsoluteFill, Audio, Sequence, Series, staticFile, useCurrentFrame } from 'remotion';
import draftTimings from '../../data/cmrp23V3DraftTimings.json';
import { EDITORIAL } from '../../design/tokens';
import { ProgressHairline, ShutterReveal } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';
import { Ch01HookSmokeAndContext } from './Ch01HookSmokeAndContext';
import { Ch02SevenQuestionsMatrix } from './Ch02SevenQuestionsMatrix';
import { Ch03HiddenSafetyCutaway } from './Ch03HiddenSafetyCutaway';
import { Ch04DecisionTree } from './Ch04DecisionTree';
import { Ch05FfiScadaLab } from './Ch05FfiScadaLab';
import { Ch06ExamChallenge } from './Ch06ExamChallenge';
import { Ch07SummaryOutro } from './Ch07SummaryOutro';

export interface Cmrp23V3Props {
  lang?: VideoLang;
}

function renderChapter(
  id: string,
  lang: VideoLang,
  subBeats?: Record<string, number>,
): React.ReactNode {
  switch (id) {
    case 'ch01_hook':
      return <Ch01HookSmokeAndContext lang={lang} subBeats={subBeats} />;
    case 'ch02_seven_questions':
      return <Ch02SevenQuestionsMatrix lang={lang} subBeats={subBeats} />;
    case 'ch03_hidden_safety':
      return <Ch03HiddenSafetyCutaway lang={lang} subBeats={subBeats} />;
    case 'ch04_decision_tree':
      return <Ch04DecisionTree lang={lang} subBeats={subBeats} />;
    case 'ch05_ffi_scada':
      return (
        <ShutterReveal>
          <Ch05FfiScadaLab lang={lang} subBeats={subBeats} />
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

export const Cmrp23V3Masterclass: React.FC<Cmrp23V3Props> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();

  const activeChapter = draftTimings.chapters.find(
    (ch) => frame >= ch.startFrame && frame < ch.startFrame + ch.durationFrames,
  );
  const isScadaNow = activeChapter?.mode === 'scada';

  const examChapter = draftTimings.chapters.find((ch) => ch.id === 'ch06_exam_challenge');
  const countdownGlobalStart =
    (examChapter?.startFrame ?? 16950) + (examChapter?.subBeats?.countdown ?? 1260);
  const revealGlobalStart =
    (examChapter?.startFrame ?? 16950) + (examChapter?.subBeats?.reveal ?? 1560);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Series>
        {draftTimings.chapters.map((ch, idx) => {
          const usesWipe = ch.id === 'ch05_ffi_scada' || ch.id === 'ch06_exam_challenge';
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
