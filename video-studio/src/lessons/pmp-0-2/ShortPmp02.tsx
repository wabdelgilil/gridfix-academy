import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const ShortPmp02: React.FC = () => {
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
        PMP 2026 // ELIGIBILITY
      </div>
      <div style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.3, opacity: s }}>
        أكبر غلطة بترفض طلب التسجيل في PMP!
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
        حساب مشروعين متداخلين في نفس السنة مرتين! PMI تحسب الشهر المتداخل مرة واحدة فقط.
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
        36 شهراً بالبكالوريوس (أو 60 بدونها) + 35 ساعة تدريب.
      </div>
    </AbsoluteFill>
  );
};
