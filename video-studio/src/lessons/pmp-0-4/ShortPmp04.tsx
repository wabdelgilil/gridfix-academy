import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const ShortPmp04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PMP_THEME.warRoomBg,
        color: PMP_THEME.warRoomText,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        padding: 56,
        justifyContent: 'center',
        gap: 28,
      }}
    >
      <div style={{ fontFamily: IBM_MONO, fontSize: 22, color: PMP_THEME.goldBright, fontWeight: 700 }}>
        PMP 2026 // TIME PACING
      </div>
      <div style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.3, opacity: s }}>
        أهم قاعدة لعدم ضياع الوقت في امتحان PMP!
      </div>
      <div
        style={{
          borderRight: `6px solid ${PMP_THEME.crimson}`,
          backgroundColor: PMP_THEME.crimsonSoft,
          padding: 28,
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        لا تتجاوز 90 ثانية في سؤال صعب! ضع Flag وتابع فوراً.
      </div>
      <div
        style={{
          borderRight: `6px solid ${PMP_THEME.emerald}`,
          backgroundColor: PMP_THEME.emeraldSoft,
          padding: 28,
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        180 سؤالاً في 240 دقيقة = 80 ثانية متوسط السؤال.
      </div>
    </AbsoluteFill>
  );
};
