import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const ShortPmp01: React.FC = () => {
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
        PMP 2026 // LESSON 0.1
      </div>
      <div style={{ fontSize: 52, fontWeight: 900, lineHeight: 1.3, opacity: s }}>
        سلّمت المشروع في الموعد والميزانية... هل نجحت؟
      </div>
      <div
        style={{
          borderRight: `6px solid ${PMP_THEME.crimson}`,
          backgroundColor: PMP_THEME.crimsonSoft,
          padding: 28,
          fontSize: 32,
          fontWeight: 700,
        }}
      >
        لو العملاء ما استخدموش المخرج (Outcome = 0)، فالمشروع لم يحقق قيمته!
      </div>
      <div
        style={{
          borderRight: `6px solid ${PMP_THEME.emerald}`,
          backgroundColor: PMP_THEME.emeraldSoft,
          padding: 28,
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        المخرج (Output) وسيلة — القيمة (Outcome) هي الهدف!
      </div>
    </AbsoluteFill>
  );
};
