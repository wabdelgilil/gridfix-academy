import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  type SpringConfig,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { EDITORIAL, SCADA, SPRING_CRISP } from '../design/tokens';

export interface CameraKeyframe {
  frame: number;
  scale: number;
  x?: number;
  y?: number;
}

interface CameraRigProps {
  keyframes: CameraKeyframe[];
  children: React.ReactNode;
}

/**
 * Deterministic virtual camera for Remotion scenes.
 * Smoothly interpolates scale and focal pan between narration sub-beats.
 */
export const CameraRig: React.FC<CameraRigProps> = ({ keyframes, children }) => {
  const frame = useCurrentFrame();

  if (keyframes.length === 0) {
    return <div style={{ width: '100%', height: '100%', display: 'flex' }}>{children}</div>;
  }

  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  let scale = sorted[0].scale;
  let tx = sorted[0].x ?? 0;
  let ty = sorted[0].y ?? 0;

  if (sorted.length > 1) {
    for (let i = 0; i < sorted.length - 1; i++) {
      const curr = sorted[i];
      const next = sorted[i + 1];
      if (frame >= curr.frame && frame <= next.frame) {
        const span = Math.max(1, next.frame - curr.frame);
        const p = interpolate(frame, [curr.frame, curr.frame + span], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.cubic),
        });
        scale = curr.scale + (next.scale - curr.scale) * p;
        tx = (curr.x ?? 0) + ((next.x ?? 0) - (curr.x ?? 0)) * p;
        ty = (curr.y ?? 0) + ((next.y ?? 0) - (curr.y ?? 0)) * p;
        break;
      }
      if (frame > next.frame) {
        scale = next.scale;
        tx = next.x ?? 0;
        ty = next.y ?? 0;
      }
    }
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        transform: `scale(${scale.toFixed(4)}) translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`,
        transformOrigin: 'center center',
      }}
    >
      {children}
    </div>
  );
};

export const ShutterReveal: React.FC<{ children: React.ReactNode; frames?: number }> = ({
  children,
  frames = 24,
}) => {
  const frame = useCurrentFrame();
  const wipe = interpolate(frame, [0, frames], [0, 100], {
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

export const ProgressHairline: React.FC<{ isScada: boolean }> = ({ isScada }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progressPct = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 6,
        backgroundColor: isScada ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)',
        zIndex: 60,
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${progressPct}%`,
          backgroundColor: isScada ? SCADA.amber : EDITORIAL.brandBlue,
        }}
      />
    </div>
  );
};

export function resolveBeat(
  subBeats: Record<string, number> | undefined,
  key: string,
  durationInFrames: number,
  fallbackRatio: number,
): number {
  const val = subBeats?.[key];
  if (typeof val === 'number' && Number.isFinite(val)) {
    return val;
  }
  return Math.round(durationInFrames * fallbackRatio);
}

export function beatSpring(
  frame: number,
  startFrame: number,
  fps: number,
  config: Partial<SpringConfig> = SPRING_CRISP,
): number {
  if (frame < startFrame) return 0;
  return spring({ frame: frame - startFrame, fps, config });
}

export function beatProgress(frame: number, startFrame: number, spanFrames = 26): number {
  return interpolate(frame, [startFrame, startFrame + Math.max(1, spanFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
}

interface StampSlamProps {
  x: number;
  y: number;
  text: string;
  color: string;
  bg?: string;
  rotate?: number;
  progress: number;
  width?: number;
  fontSize?: number;
  fontFamily: string;
  rtl?: boolean;
}

export const StampSlam: React.FC<StampSlamProps> = ({
  x,
  y,
  text,
  color,
  bg = 'rgba(255,255,255,0.94)',
  rotate = -7,
  progress,
  width = 230,
  fontSize = 20,
  fontFamily,
  rtl = true,
}) => {
  if (progress <= 0.02) return null;
  const scale = interpolate(progress, [0, 1], [1.45, 1]);
  return (
    <g
      opacity={Math.min(1, progress * 1.4)}
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale.toFixed(3)})`}
    >
      <rect
        x={-width / 2}
        y={-26}
        width={width}
        height={52}
        rx={8}
        fill={bg}
        stroke={color}
        strokeWidth={3.5}
      />
      <rect
        x={-width / 2 + 5}
        y={-21}
        width={width - 10}
        height={42}
        rx={5}
        fill="none"
        stroke={color}
        strokeWidth={1.2}
        strokeDasharray="6 4"
      />
      <text
        x={0}
        y={7}
        textAnchor="middle"
        fill={color}
        fontSize={fontSize}
        fontWeight={800}
        fontFamily={fontFamily}
        style={rtl ? { direction: 'rtl', unicodeBidi: 'plaintext' } : { direction: 'ltr' }}
      >
        {text}
      </text>
    </g>
  );
};
