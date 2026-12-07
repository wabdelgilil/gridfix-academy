import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  Series,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { EDITORIAL, SCADA } from '../../design/tokens';
import masterTimings from '../../data/cmrp11MasterTimings.json';
import { Ch01HookAndDilemma } from './Ch01HookAndDilemma';
import { Ch02NowlanAndLambda } from './Ch02NowlanAndLambda';
import { Ch03TwoGroups } from './Ch03TwoGroups';
import { Ch04SixCurvesDeepDive } from './Ch04SixCurvesDeepDive';
import { Ch05ScadaCaseStudy } from './Ch05ScadaCaseStudy';
import { Ch06ExamTrapAndRule } from './Ch06ExamTrapAndRule';
import { Ch07SummaryOutro } from './Ch07SummaryOutro';

const ShutterReveal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const wipe = interpolate(frame, [0, 24], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ clipPath: `inset(0 ${100 - wipe}% 0 0)` }}>
      {children}
    </AbsoluteFill>
  );
};

function renderChapter(id: string, subBeats?: Record<string, number>): React.ReactNode {
  switch (id) {
    case 'ch01_hook':
      return <Ch01HookAndDilemma subBeats={subBeats} />;
    case 'ch02_nowlan_lambda':
      return <Ch02NowlanAndLambda subBeats={subBeats} />;
    case 'ch03_two_groups':
      return <Ch03TwoGroups subBeats={subBeats} />;
    case 'ch04_six_curves':
      return <Ch04SixCurvesDeepDive subBeats={subBeats} />;
    case 'ch05_scada_case':
      return (
        <ShutterReveal>
          <Ch05ScadaCaseStudy subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch06_exam_trap':
      return (
        <ShutterReveal>
          <Ch06ExamTrapAndRule subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch07_outro':
      return <Ch07SummaryOutro />;
    default:
      return null;
  }
}

export const Cmrp11Masterclass: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progressPct = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeChapter = masterTimings.chapters.find(
    (ch) => frame >= ch.startFrame && frame < ch.startFrame + ch.durationFrames,
  );
  const isScadaNow = activeChapter?.id === 'ch05_scada_case';

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      {/* 3 Synchronized Master Batch Audio Tracks (Zero Dead Silence) */}
      {masterTimings.batches.map((b) => (
        <Sequence key={b.batch} from={b.startFrame} durationInFrames={b.durationFrames}>
          <Audio src={staticFile(b.audioSrc)} />
        </Sequence>
      ))}

      {/* 7 Visually Continuous Chapters Aligned to Exact Whisper Word Timestamps */}
      <Series>
        {masterTimings.chapters.map((ch) => {
          const usesWipe = ch.id === 'ch05_scada_case' || ch.id === 'ch06_exam_trap';
          return (
            <Series.Sequence
              key={ch.id}
              offset={usesWipe ? -24 : 0}
              durationInFrames={ch.durationFrames + (usesWipe ? 24 : 0)}
            >
              {renderChapter(
                ch.id,
                Object.fromEntries(
                  Object.entries(ch.subBeats ?? {}).filter(([, v]) => typeof v === 'number'),
                ) as Record<string, number>,
              )}
            </Series.Sequence>
          );
        })}
      </Series>

      {/* Clean No-Footer Bottom Real-Seconds Progress Hairline */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: isScadaNow ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)',
          zIndex: 50,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            backgroundColor: isScadaNow ? SCADA.amber : EDITORIAL.brandBlue,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
