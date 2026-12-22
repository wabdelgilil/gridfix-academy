import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const ShortPmp03: React.FC = () => {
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
        PMP 2026 // ECO UPDATE
      </div>
      <div style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.3, opacity: s }}>
        أكبر تغيير في امتحان PMP يوليو 2026!
      </div>
      <div
        style={{
          borderRight: `6px solid ${PMP_THEME.goldBright}`,
          backgroundColor: PMP_THEME.goldSoft,
          padding: 28,
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        بيئة الأعمال (ESG + GenAI + المنافع) قفزت من 8% إلى 26% (47 سؤالاً)!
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
        العمليات 41% | الأفراد 33% | 60% رشيق وهجين.
      </div>
    </AbsoluteFill>
  );
};
