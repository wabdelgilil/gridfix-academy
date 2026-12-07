import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MONO_FONT, SPRING_SMOOTH, SPRING_SNAPPY, THEME } from '../theme';

export const Scene05Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({ frame, fps, config: SPRING_SMOOTH });
  const ctaSpring = spring({ frame: Math.max(0, frame - 22), fps, config: SPRING_SNAPPY });

  const ringRotate = (frame * 1.4) % 360;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 34,
        textAlign: 'center',
      }}
    >
      {/* Animated Geometric Brand Emblem */}
      <div
        style={{
          position: 'relative',
          width: 150,
          height: 150,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${cardSpring})`,
        }}
      >
        <svg
          width="150"
          height="150"
          viewBox="0 0 150 150"
          style={{ position: 'absolute', inset: 0 }}
        >
          <circle
            cx="75"
            cy="75"
            r="68"
            fill="none"
            stroke={THEME.accent}
            strokeWidth="3"
            strokeDasharray="16 10"
            transform={`rotate(${ringRotate} 75 75)`}
          />
          <circle
            cx="75"
            cy="75"
            r="54"
            fill="rgba(56, 189, 248, 0.14)"
            stroke={THEME.accent}
            strokeWidth="2"
          />
        </svg>
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 44,
            fontWeight: 700,
            color: THEME.accent,
            textShadow: `0 0 24px ${THEME.accentGlow}`,
          }}
        >
          GF
        </span>
      </div>

      {/* Main Brand Headline */}
      <div
        style={{
          opacity: cardSpring,
          transform: `translateY(${interpolate(cardSpring, [0, 1], [28, 0])}px)`,
        }}
      >
        <div style={{ fontSize: 58, fontWeight: 900, color: THEME.textPrimary }}>
          أكاديمية GridFix التعليمية
        </div>
        <div style={{ fontSize: 28, fontWeight: 600, color: THEME.textSecondary, marginTop: 10 }}>
          ذاكر الشرح كاملاً واختبر نفسك في كويز السيناريوهات للدرس مجاناً
        </div>
      </div>

      {/* CTA Pill */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 18,
          background: `linear-gradient(90deg, #0284c7, ${THEME.accent})`,
          color: '#020617',
          padding: '20px 44px',
          borderRadius: 999,
          fontSize: 30,
          fontWeight: 900,
          boxShadow: `0 0 42px ${THEME.accentGlow}`,
          transform: `scale(${interpolate(ctaSpring, [0, 1], [0.85, 1])})`,
          opacity: ctaSpring,
        }}
      >
        <span style={{ fontFamily: MONO_FONT }}>gridfix.net</span>
        <span>•</span>
        <span>الرابط في صندوق الوصف</span>
      </div>
    </div>
  );
};
