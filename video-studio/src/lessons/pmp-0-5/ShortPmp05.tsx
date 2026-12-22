import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const ShortPmp05: React.FC = () => {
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
        PMP 2026 // SCRUM vs KANBAN
      </div>
      <div style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.3, opacity: s }}>
        متى تختار Scrum ومتى تختار Kanban في امتحان PMP؟
      </div>
      <div
        style={{
          borderRight: `6px solid ${PMP_THEME.emerald}`,
          backgroundColor: PMP_THEME.emeraldSoft,
          padding: 28,
          fontSize: 29,
          fontWeight: 700,
        }}
      >
        Scrum: عندما تريد دورات ثابتة (Sprints) وإيقاع تسليم منتظم.
      </div>
      <div
        style={{
          borderRight: `6px solid ${PMP_THEME.goldBright}`,
          backgroundColor: PMP_THEME.goldSoft,
          padding: 28,
          fontSize: 29,
          fontWeight: 700,
        }}
      >
        Kanban: عندما يكون تدفق العمل متصلاً ومتغيراً مع ضبط WIP!
      </div>
    </AbsoluteFill>
  );
};
