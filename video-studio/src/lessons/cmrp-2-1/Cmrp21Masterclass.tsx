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
import masterTimings from '../../data/cmrp21MasterTimings.json';
import { Ch01HookAndBudget } from './Ch01HookAndBudget';
import { Ch02RiskMatrix5x5 } from './Ch02RiskMatrix5x5';
import { Ch03FourConsequencesAndEHS } from './Ch03FourConsequencesAndEHS';
import { Ch04ParetoWarehouseABC } from './Ch04ParetoWarehouseABC';
import { Ch05PlantRedundancyPID } from './Ch05PlantRedundancyPID';
import { Ch06CmmsPriorityVsCriticality } from './Ch06CmmsPriorityVsCriticality';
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
      return <Ch01HookAndBudget subBeats={subBeats} />;
    case 'ch02_risk_matrix':
      return <Ch02RiskMatrix5x5 subBeats={subBeats} />;
    case 'ch03_consequences_ehs':
      return <Ch03FourConsequencesAndEHS subBeats={subBeats} />;
    case 'ch04_pareto_abc':
      return <Ch04ParetoWarehouseABC subBeats={subBeats} />;
    case 'ch05_pid_redundancy':
      return (
        <ShutterReveal>
          <Ch05PlantRedundancyPID subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch06_cmms_priority':
      return <Ch06CmmsPriorityVsCriticality subBeats={subBeats} />;
    case 'ch07_outro':
      return (
        <ShutterReveal>
          <Ch07SummaryOutro />
        </ShutterReveal>
      );
    default:
      return null;
  }
}

export const Cmrp21Masterclass: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(100, (frame / durationInFrames) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-2-1-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const overlapsNext = idx === 3 || idx === 5;
          return (
            <Series.Sequence
              key={ch.id}
              durationInFrames={overlapsNext ? ch.durationFrames + WIPE_FRAMES : ch.durationFrames}
              offset={idx === 4 || idx === 6 ? -WIPE_FRAMES : 0}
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
