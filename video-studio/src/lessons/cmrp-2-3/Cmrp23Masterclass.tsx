import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Series,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { EDITORIAL, SCADA } from '../../design/tokens';
import masterTimings from '../../data/cmrp23MasterTimings.json';
import { Ch01HookSaeJa1011 } from './Ch01HookSaeJa1011';
import { Ch02SevenQuestions } from './Ch02SevenQuestions';
import { Ch03OperatingContext } from './Ch03OperatingContext';
import { Ch04HiddenFailuresFFT } from './Ch04HiddenFailuresFFT';
import { Ch05DecisionTreeLogic } from './Ch05DecisionTreeLogic';
import { Ch06GoalAndExamTraps } from './Ch06GoalAndExamTraps';
import { Ch07SummaryOutro } from './Ch07SummaryOutro';

const WIPE_FRAMES = 24;

const ShutterReveal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const wipe = interpolate(frame, [0, WIPE_FRAMES], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ clipPath: `inset(0 ${100 - wipe}% 0 0)` }}>
      <Audio src={staticFile('sfx/shutter.wav')} volume={0.18} />
      {children}
      {wipe > 0 && wipe < 100 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: `${100 - wipe}%`,
            width: 4,
            backgroundColor: SCADA.amber,
            zIndex: 40,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

function renderChapter(id: string, subBeats?: Record<string, number>): React.ReactNode {
  switch (id) {
    case 'ch01_hook':
      return <Ch01HookSaeJa1011 subBeats={subBeats} />;
    case 'ch02_seven_questions':
      return <Ch02SevenQuestions subBeats={subBeats} />;
    case 'ch03_operating_context':
      return <Ch03OperatingContext subBeats={subBeats} />;
    case 'ch04_hidden_failures':
      return (
        <ShutterReveal>
          <Ch04HiddenFailuresFFT subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch05_decision_tree':
      return <Ch05DecisionTreeLogic subBeats={subBeats} />;
    case 'ch06_goal_traps':
      return (
        <ShutterReveal>
          <Ch06GoalAndExamTraps subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch07_outro':
      return <Ch07SummaryOutro />;
    default:
      return null;
  }
}

export const Cmrp23Masterclass: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(100, (frame / durationInFrames) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-2-3-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const overlapsNext = idx === 2 || idx === 4;
          return (
            <Series.Sequence
              key={ch.id}
              durationInFrames={overlapsNext ? ch.durationFrames + WIPE_FRAMES : ch.durationFrames}
              offset={idx === 3 || idx === 5 ? -WIPE_FRAMES : 0}
            >
              {renderChapter(ch.id, ch.subBeats as Record<string, number>)}
            </Series.Sequence>
          );
        })}
      </Series>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 5,
          backgroundColor: 'rgba(128,128,128,0.18)',
          zIndex: 50,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            backgroundColor: EDITORIAL.brandBlue,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
