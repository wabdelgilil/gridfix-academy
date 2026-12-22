import React from 'react';
import { AbsoluteFill } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const ThumbnailPmp02: React.FC = () => (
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
      <span style={{ backgroundColor: PMP_THEME.emeraldDeep, color: '#FFF', padding: '8px 20px', fontSize: 24, fontWeight: 800 }}>
        كورس PMP 2026 — الدرس 0.2
      </span>
      <span style={{ fontFamily: IBM_MONO, fontSize: 22, color: PMP_THEME.goldBright, fontWeight: 700 }}>
        GRIDFIX ACADEMY
      </span>
    </div>
    <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.25 }}>
      شروط التسجيل في PMP
      <br />
      <span style={{ color: PMP_THEME.goldBright }}>36 vs 60 شهراً + فخ الـ Audit</span>
    </div>
    <div style={{ display: 'flex', gap: 18, fontSize: 24, fontWeight: 700 }}>
      <span style={{ backgroundColor: PMP_THEME.warRoomPanel, padding: '12px 22px', border: `2px solid ${PMP_THEME.emerald}` }}>
        🎓 35 Contact Hours
      </span>
      <span style={{ backgroundColor: PMP_THEME.warRoomPanel, padding: '12px 22px', border: `2px solid ${PMP_THEME.goldBright}` }}>
        📅 10-Year Window
      </span>
    </div>
  </AbsoluteFill>
);
