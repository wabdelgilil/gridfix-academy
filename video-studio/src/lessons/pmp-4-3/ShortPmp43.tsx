import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const ShortPmp43: React.FC = () => {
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
      <div
        style={{
          fontFamily: IBM_MONO,
          fontSize: 22,
          color: PMP_THEME.goldBright,
          fontWeight: 700,
        }}
      >
        PMP 2026 // EVM QUICK RULE
      </div>
      <div style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.3, opacity: s }}>
        صرفت 60% من الميزانية في 60% من الوقت... هل مشروعك سليم؟
      </div>
      <div
        style={{
          borderRight: `6px solid ${PMP_THEME.crimson}`,
          backgroundColor: PMP_THEME.crimsonSoft,
          padding: 28,
          fontSize: 34,
          fontWeight: 700,
        }}
      >
        لا! لو أنجزت 40% فقط، فمؤشر التكلفة CPI = 0.67 ومشروعك ينزف!
      </div>
      <div
        style={{
          borderRight: `6px solid ${PMP_THEME.emerald}`,
          backgroundColor: PMP_THEME.emeraldSoft,
          padding: 28,
          fontSize: 32,
          fontWeight: 700,
        }}
      >
        القاعدة الذهبية: SPI = EV ÷ PV | CPI = EV ÷ AC
      </div>
    </AbsoluteFill>
  );
};
