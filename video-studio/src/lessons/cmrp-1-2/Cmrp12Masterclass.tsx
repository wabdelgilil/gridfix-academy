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
import masterTimings from '../../data/cmrp12MasterTimings.json';
import { Ch01HookAndPF } from './Ch01HookAndPF';
import { Ch02PFCurveAnatomy } from './Ch02PFCurveAnatomy';
import { Ch03HalfIntervalRule } from './Ch03HalfIntervalRule';
import { Ch04TechHierarchy } from './Ch04TechHierarchy';
import { Ch05ScadaGearbox } from './Ch05ScadaGearbox';
import { Ch06ExamTrapOilVsVib } from './Ch06ExamTrapOilVsVib';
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
      return <Ch01HookAndPF subBeats={subBeats} />;
    case 'ch02_pf_anatomy':
      return <Ch02PFCurveAnatomy subBeats={subBeats} />;
    case 'ch03_half_rule':
      return <Ch03HalfIntervalRule subBeats={subBeats} />;
    case 'ch04_hierarchy':
      return <Ch04TechHierarchy subBeats={subBeats} />;
    case 'ch05_scada_case':
      return (
        <ShutterReveal>
          <Ch05ScadaGearbox subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch06_exam_trap':
      return (
        <ShutterReveal>
          <Ch06ExamTrapOilVsVib subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch07_outro':
      return <Ch07SummaryOutro />;
    default:
      return null;
  }
}

export const Cmrp12Masterclass: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progressPct = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeChapter = masterTimings.chapters.find(
    (ch) => frame >= ch.startFrame && frame < ch.startFrame + ch.durationFrames,
  );
  const isLabNow = activeChapter?.id === 'ch05_scada_case';

  const ch06 = masterTimings.chapters.find((c) => c.id === 'ch06_exam_trap');
  const chimeStartFrame = ch06 ? ch06.startFrame + (ch06.subBeats?.reveal ?? 655) : -1;

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      {/* 3 Synchronized Master Batch Audio Tracks (-14 LUFS) */}
      {masterTimings.batches.map((b) => (
        <Sequence key={b.batch} from={b.startFrame} durationInFrames={b.durationFrames}>
          <Audio src={staticFile(b.audioSrc)} />
        </Sequence>
      ))}

      {/* Subtle Studio Micro SFX: Warm Confirmation Chime on Exam Answer Reveal */}
      {chimeStartFrame > 0 && (
        <Sequence from={chimeStartFrame} durationInFrames={20}>
          <Audio src={staticFile('sfx/chime.wav')} volume={0.16} />
        </Sequence>
      )}

      {/* 7 Visually Continuous Chapters Aligned to Exact Whisper Word Timestamps */}
      <Series>
        {masterTimings.chapters.map((ch) => {
          const usesWipe = ch.id === 'ch05_scada_case' || ch.id === 'ch06_exam_trap';
          return (
            <Series.Sequence
              key={ch.id}
              offset={usesWipe ? -WIPE_FRAMES : 0}
              durationInFrames={ch.durationFrames + (usesWipe ? WIPE_FRAMES : 0)}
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

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: isLabNow ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)',
          zIndex: 50,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            backgroundColor: isLabNow ? SCADA.amber : EDITORIAL.brandBlue,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
