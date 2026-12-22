import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from './tokens';

interface PmpDossierSheetProps {
  title: string;
  sectionTag: string;
  sheetLabel: string;
  children: React.ReactNode;
}

export const PmpDossierSheet: React.FC<PmpDossierSheetProps> = ({
  title,
  sectionTag,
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
        backgroundColor: PMP_THEME.ivory,
        color: PMP_THEME.ink,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        backgroundImage: `
          linear-gradient(to right, ${PMP_THEME.ivoryGrid} 1px, transparent 1px),
          linear-gradient(to bottom, ${PMP_THEME.ivoryGrid} 1px, transparent 1px)
        `,
        backgroundSize: '44px 44px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 32,
          border: `2px solid ${PMP_THEME.emeraldDeep}`,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'rgba(247, 245, 239, 0.9)',
        }}
      >
        <div
          style={{
            height: 64,
            borderBottom: `2px solid ${PMP_THEME.emeraldDeep}`,
            backgroundColor: PMP_THEME.ivoryPanel,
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
                padding: '4px 12px',
                backgroundColor: PMP_THEME.emeraldDeep,
                color: '#FFFFFF',
                fontFamily: IBM_MONO,
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              PMP 2026
            </div>
            <span style={{ fontSize: 20, fontWeight: 700, color: PMP_THEME.ink }}>
              {title}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              fontFamily: IBM_MONO,
              fontSize: 13,
              fontWeight: 700,
              color: PMP_THEME.inkMuted,
              direction: 'ltr',
            }}
          >
            <span>{sectionTag}</span>
            <span style={{ color: PMP_THEME.gold }}>{sheetLabel}</span>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', minHeight: 0, position: 'relative' }}>
          {children}
        </div>
      </div>

      {/* Clean bottom progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 5,
          backgroundColor: 'rgba(6, 78, 59, 0.14)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            backgroundColor: PMP_THEME.emeraldDeep,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
