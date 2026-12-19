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
import masterTimings from '../../data/cmrp31MasterTimings.json';
import { Ch01HookBottleneck } from './Ch01HookBottleneck';
import { Ch02FiveSteps } from './Ch02FiveSteps';
import { Ch03BottlingConveyor } from './Ch03BottlingConveyor';
import { Ch04DrumBufferRope } from './Ch04DrumBufferRope';
import { Ch05NonBottleneckTrap } from './Ch05NonBottleneckTrap';
import { Ch06SummaryOutro } from './Ch06SummaryOutro';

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
      return <Ch01HookBottleneck subBeats={subBeats} />;
    case 'ch02_five_steps':
      return <Ch02FiveSteps subBeats={subBeats} />;
    case 'ch03_bottling_conveyor':
      return (
        <ShutterReveal>
          <Ch03BottlingConveyor subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch04_dbr':
      return <Ch04DrumBufferRope subBeats={subBeats} />;
    case 'ch05_non_bottleneck':
      return (
        <ShutterReveal>
          <Ch05NonBottleneckTrap subBeats={subBeats} />
        </ShutterReveal>
      );
    case 'ch06_outro':
      return <Ch06SummaryOutro />;
    default:
      return null;
  }
}

export const Cmrp31Masterclass: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(100, (frame / durationInFrames) * 100);

  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper }}>
      <Audio src={staticFile('audio/cmrp-3-1-master/master_01.wav')} />
      <Series>
        {masterTimings.chapters.map((ch, idx) => {
          const overlapsNext = idx === 1 || idx === 3;
          return (
            <Series.Sequence
              key={ch.id}
              durationInFrames={overlapsNext ? ch.durationFrames + WIPE_FRAMES : ch.durationFrames}
              offset={idx === 2 || idx === 4 ? -WIPE_FRAMES : 0}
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
