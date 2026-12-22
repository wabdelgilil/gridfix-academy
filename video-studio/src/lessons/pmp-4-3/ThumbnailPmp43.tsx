import React from 'react';
import { AbsoluteFill } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const ThumbnailPmp43: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: PMP_THEME.warRoomBg,
        color: PMP_THEME.warRoomText,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        padding: 56,
        justifyContent: 'space-between',
        border: `6px solid ${PMP_THEME.goldBright}`,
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
          كورس PMP 2026 — الدرس 4.3
        </span>
        <span
          style={{
            fontFamily: IBM_MONO,
            fontSize: 22,
            color: PMP_THEME.goldBright,
            fontWeight: 700,
          }}
        >
          GRIDFIX ACADEMY
        </span>
      </div>

      <div style={{ fontSize: 66, fontWeight: 900, lineHeight: 1.25 }}>
        إدارة القيمة المكتسبة <span style={{ color: PMP_THEME.goldBright }}>EVM</span>
        <br />
        <span style={{ color: PMP_THEME.emerald }}>كشف الخداع في تقارير المشاريع!</span>
      </div>

      <div style={{ display: 'flex', gap: 20, fontFamily: IBM_MONO, fontSize: 28, fontWeight: 700 }}>
        <span style={{ backgroundColor: PMP_THEME.warRoomPanel, padding: '12px 24px', border: `2px solid ${PMP_THEME.emerald}` }}>
          SPI = EV / PV
        </span>
        <span style={{ backgroundColor: PMP_THEME.warRoomPanel, padding: '12px 24px', border: `2px solid ${PMP_THEME.goldBright}` }}>
          CPI = EV / AC
        </span>
        <span style={{ backgroundColor: PMP_THEME.warRoomPanel, padding: '12px 24px', border: `2px solid ${PMP_THEME.crimson}` }}>
          EAC & TCPI
        </span>
      </div>
    </AbsoluteFill>
  );
};
