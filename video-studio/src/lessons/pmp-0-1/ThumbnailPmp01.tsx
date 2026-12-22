import React from 'react';
import { AbsoluteFill } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const ThumbnailPmp01: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: PMP_THEME.warRoomBg,
        color: PMP_THEME.warRoomText,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        padding: 56,
        justifyContent: 'space-between',
        border: `6px solid ${PMP_THEME.emerald}`,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span
          style={{
            backgroundColor: PMP_THEME.emeraldDeep,
            color: '#FFFFFF',
            padding: '8px 20px',
            fontSize: 24,
            fontWeight: 800,
          }}
        >
          كورس PMP 2026 — الدرس 0.1
        </span>
        <span style={{ fontFamily: IBM_MONO, fontSize: 22, color: PMP_THEME.goldBright, fontWeight: 700 }}>
          GRIDFIX ACADEMY
        </span>
      </div>

      <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.25 }}>
        ما هي إدارة المشاريع؟
        <br />
        <span style={{ color: PMP_THEME.goldBright }}>المخرج vs القيمة (PMBOK 8)</span>
      </div>

      <div style={{ display: 'flex', gap: 18, fontSize: 24, fontWeight: 700 }}>
        <span style={{ backgroundColor: PMP_THEME.warRoomPanel, padding: '12px 22px', border: `2px solid ${PMP_THEME.emerald}` }}>
          🚀 Project vs Operations
        </span>
        <span style={{ backgroundColor: PMP_THEME.warRoomPanel, padding: '12px 22px', border: `2px solid ${PMP_THEME.goldBright}` }}>
          💎 Output vs Outcome
        </span>
      </div>
    </AbsoluteFill>
  );
};
