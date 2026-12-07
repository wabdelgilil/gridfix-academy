import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Series,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { EDITORIAL, SCADA } from '../../design/tokens';
import { Ch01HookAndPF } from './Ch01HookAndPF';
import { Ch02PFCurveAnatomy } from './Ch02PFCurveAnatomy';
import { Ch03HalfIntervalRule } from './Ch03HalfIntervalRule';
import { Ch04TechHierarchy } from './Ch04TechHierarchy';
import { Ch05ScadaGearbox } from './Ch05ScadaGearbox';
import { Ch06ExamTrapOilVsVib } from './Ch06ExamTrapOilVsVib';
import { Ch07SummaryOutro } from './Ch07SummaryOutro';
import { CMRP_1_2_CHAPTERS, CMRP_1_2_FPS } from './lessonSpec';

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
      {children}
      {/* Crisp leading architectural shutter edge during transition */}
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

function renderChapter(id: string): React.ReactNode {
  switch (id) {
    case 'ch01_hook':
      return <Ch01HookAndPF />;
    case 'ch02_pf_anatomy':
      return <Ch02PFCurveAnatomy />;
    case 'ch03_half_rule':
      return <Ch03HalfIntervalRule />;
    case 'ch04_hierarchy':
      return <Ch04TechHierarchy />;
    case 'ch05_scada_case':
      return (
        <ShutterReveal>
          <Ch05ScadaGearbox />
        </ShutterReveal>
      );
    case 'ch06_exam_trap':
      return (
        <ShutterReveal>
          <Ch06ExamTrapOilVsVib />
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

  let cursor = 0;
  let isScadaNow = false;
  for (const ch of CMRP_1_2_CHAPTERS) {
    const durFrames = ch.draftDurationSec * CMRP_1_2_FPS;
    if (frame >= cursor && frame < cursor + durFrames) {
      isScadaNow = ch.mode === 'scada';
      break;
    }
    cursor += durFrames;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Series>
        {CMRP_1_2_CHAPTERS.map((ch) => {
          const usesWipe = ch.id === 'ch05_scada_case' || ch.id === 'ch06_exam_trap';
          return (
            <Series.Sequence
              key={ch.id}
              offset={usesWipe ? -WIPE_FRAMES : 0}
              durationInFrames={ch.draftDurationSec * CMRP_1_2_FPS + (usesWipe ? WIPE_FRAMES : 0)}
            >
              {renderChapter(ch.id)}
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
