import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Series,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BlueprintShell, type HudSection } from '../components/BlueprintShell';
import { Scene01Hook } from '../scenes/Scene01Hook';
import { Scene02SplitData } from '../scenes/Scene02SplitData';
import { Scene03SixCurves } from '../scenes/Scene03SixCurves';
import { Scene04StrategyPivot } from '../scenes/Scene04StrategyPivot';
import { Scene05Outro } from '../scenes/Scene05Outro';

export interface SceneTiming {
  id: string;
  title: string;
  audioSrc: string;
  audioDurationSec: number;
  durationSec: number;
  startFrame: number;
  durationFrames: number;
}

export type Cmrp11ShowcaseProps = {
  scenes: SceneTiming[];
};

const HUD_SECTIONS: HudSection[] = [
  { id: '01_hook', label: 'المعضلة' },
  { id: '02_split_data', label: '11% vs 89%' },
  { id: '03_six_curves', label: 'المنحنيات الستة' },
  { id: '04_strategy_pivot', label: 'التحول لـ CBM' },
  { id: '05_outro', label: 'المنصة' },
];

const SceneFadeWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 8), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
      {children}
    </AbsoluteFill>
  );
};

function renderSceneById(id: string): React.ReactNode {
  switch (id) {
    case '01_hook':
      return <Scene01Hook />;
    case '02_split_data':
      return <Scene02SplitData />;
    case '03_six_curves':
      return <Scene03SixCurves />;
    case '04_strategy_pivot':
      return <Scene04StrategyPivot />;
    case '05_outro':
      return <Scene05Outro />;
    default:
      return null;
  }
}

export const Cmrp11Showcase: React.FC<Cmrp11ShowcaseProps> = ({ scenes }) => {
  const frame = useCurrentFrame();

  let activeSectionIndex = 0;
  for (let i = 0; i < scenes.length; i++) {
    const s = scenes[i];
    if (frame >= s.startFrame && frame < s.startFrame + s.durationFrames) {
      activeSectionIndex = i;
      break;
    }
    if (i === scenes.length - 1 && frame >= s.startFrame) {
      activeSectionIndex = i;
    }
  }

  return (
    <BlueprintShell sections={HUD_SECTIONS} activeSectionIndex={activeSectionIndex}>
      <Series>
        {scenes.map((scene) => (
          <Series.Sequence key={scene.id} durationInFrames={scene.durationFrames}>
            <Audio src={staticFile(scene.audioSrc)} />
            <SceneFadeWrapper>{renderSceneById(scene.id)}</SceneFadeWrapper>
          </Series.Sequence>
        ))}
      </Series>
    </BlueprintShell>
  );
};
