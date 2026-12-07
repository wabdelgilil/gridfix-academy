import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { ARABIC_FONT, MONO_FONT, THEME } from '../theme';

export interface HudSection {
  id: string;
  label: string;
}

interface BlueprintShellProps {
  sections: HudSection[];
  activeSectionIndex: number;
  children: React.ReactNode;
}

export const BlueprintShell: React.FC<BlueprintShellProps> = ({
  sections,
  activeSectionIndex,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Exact real-seconds progress bar: reaches 100% on the final frame only
  const progressPct = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle slow parallax drift on the CAD blueprint grid
  const gridOffsetX = (frame * 0.35) % 60;
  const gridOffsetY = (frame * 0.2) % 60;

  // Ambient cyan pulse orb breathing
  const orbOpacity = 0.16 + Math.sin(frame / 28) * 0.05;

  return (
    <AbsoluteFill
      style={{
        background: THEME.bgGradient,
        fontFamily: ARABIC_FONT,
        color: THEME.textPrimary,
        direction: 'rtl',
        overflow: 'hidden',
      }}
    >
      {/* Animated CAD Blueprint Grid Layer */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.065) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.065) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          transform: `translate(${gridOffsetX}px, ${gridOffsetY}px)`,
        }}
      />

      {/* Ambient Radial Engineering Glow */}
      <div
        style={{
          position: 'absolute',
          top: -180,
          left: '50%',
          width: 1100,
          height: 520,
          marginLeft: -550,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${THEME.accent} 0%, transparent 70%)`,
          opacity: orbOpacity,
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      {/* Persistent Top HUD: Academy Brand + Minimap */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 56,
          right: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 20,
        }}
      >
        {/* Academy Badge (Right in RTL) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            background: 'rgba(15, 23, 42, 0.78)',
            border: `1px solid ${THEME.accentSoft}`,
            borderRadius: 14,
            padding: '10px 20px',
            boxShadow: `0 0 24px rgba(56, 189, 248, 0.12)`,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: THEME.accent,
              boxShadow: `0 0 14px ${THEME.accent}`,
            }}
          />
          <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: 0.3 }}>
            GridFix Academy
          </span>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: 16,
              fontWeight: 700,
              color: THEME.accent,
              background: THEME.accentSoft,
              padding: '3px 10px',
              borderRadius: 8,
            }}
          >
            CMRP 1.1
          </span>
        </div>

        {/* Persistent HUD Minimap (Left in RTL) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(15, 23, 42, 0.72)',
            border: `1px solid ${THEME.surfaceBorder}`,
            borderRadius: 14,
            padding: '8px 14px',
          }}
        >
          {sections.map((section, idx) => {
            const isActive = idx === activeSectionIndex;
            const isPast = idx < activeSectionIndex;
            return (
              <div
                key={section.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 14px',
                  borderRadius: 10,
                  background: isActive ? THEME.accentSoft : 'transparent',
                  border: isActive
                    ? `1px solid ${THEME.accent}`
                    : '1px solid transparent',
                  opacity: isActive ? 1 : isPast ? 0.65 : 0.4,
                  boxShadow: isActive ? `0 0 18px ${THEME.accentGlow}` : 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 14,
                    fontWeight: 700,
                    color: isActive ? THEME.accent : THEME.textMuted,
                  }}
                >
                  0{idx + 1}
                </span>
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: isActive ? 800 : 600,
                    color: isActive ? THEME.textPrimary : THEME.textSecondary,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {section.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Stage */}
      <div
        style={{
          position: 'absolute',
          top: 112,
          bottom: 24,
          left: 56,
          right: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        {children}
      </div>

      {/* Clean No-Footer Bottom Real-Seconds Progress Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          background: 'rgba(148, 163, 184, 0.14)',
          zIndex: 30,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: `linear-gradient(90deg, #0284c7 0%, ${THEME.accent} 65%, #7dd3fc 100%)`,
            boxShadow: `0 0 18px ${THEME.accent}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
