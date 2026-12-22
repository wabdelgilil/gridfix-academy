import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from './tokens';

interface ExecutiveBoardFrameProps {
  title: string;
  courseTag?: string;
  statusLabel: string;
  statusColor?: string;
  sheetLabel: string;
  children: React.ReactNode;
}

export const ExecutiveBoardFrame: React.FC<ExecutiveBoardFrameProps> = ({
  title,
  courseTag = 'PMBOK 8 // ECO 2026',
  statusLabel,
  statusColor = PMP_THEME.emerald,
  sheetLabel,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PMP_THEME.warRoomBg,
        color: PMP_THEME.warRoomText,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        backgroundImage: `
          linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 32,
          border: `1.5px solid ${PMP_THEME.warRoomBorder}`,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'rgba(11, 19, 32, 0.85)',
        }}
      >
        <div
          style={{
            height: 64,
            borderBottom: `1.5px solid ${PMP_THEME.warRoomBorder}`,
            backgroundColor: PMP_THEME.warRoomPanel,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 28px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 10,
                height: 26,
                backgroundColor: PMP_THEME.goldBright,
              }}
            />
            <span style={{ fontSize: 20, fontWeight: 700 }}>{title}</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              fontFamily: IBM_MONO,
              fontSize: 13,
              fontWeight: 700,
              color: PMP_THEME.warRoomMuted,
              direction: 'ltr',
            }}
          >
            <span>{courseTag}</span>
            <span style={{ color: statusColor }}>{statusLabel}</span>
            <span style={{ color: PMP_THEME.goldBright }}>{sheetLabel}</span>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', minHeight: 0, position: 'relative' }}>
          {children}
        </div>
      </div>

      {/* Clean bottom progress bar only — no footer text */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 5,
          backgroundColor: 'rgba(255,255,255,0.08)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            backgroundColor: PMP_THEME.emerald,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
