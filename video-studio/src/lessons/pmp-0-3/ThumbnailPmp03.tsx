import React from 'react';
import { AbsoluteFill } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const ThumbnailPmp03: React.FC = () => (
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
      <span style={{ backgroundColor: PMP_THEME.emeraldDeep, color: '#FFF', padding: '8px 20px', fontSize: 24, fontWeight: 800 }}>
        كورس PMP 2026 — الدرس 0.3
      </span>
      <span style={{ fontFamily: IBM_MONO, fontSize: 22, color: PMP_THEME.goldBright, fontWeight: 700 }}>
        GRIDFIX ACADEMY
      </span>
    </div>
    <div style={{ fontSize: 62, fontWeight: 900, lineHeight: 1.25 }}>
      خريطة ECO يوليو 2026
      <br />
      <span style={{ color: PMP_THEME.goldBright }}>أوزان 33 / 41 / 26 ومزيج 40/60</span>
    </div>
    <div style={{ display: 'flex', gap: 18, fontSize: 24, fontWeight: 700 }}>
      <span style={{ backgroundColor: PMP_THEME.warRoomPanel, padding: '12px 22px', border: `2px solid ${PMP_THEME.emerald}` }}>
        🚀 26 Tasks
      </span>
      <span style={{ backgroundColor: PMP_THEME.warRoomPanel, padding: '12px 22px', border: `2px solid ${PMP_THEME.goldBright}` }}>
        🌊 Waterfall vs Agile
      </span>
    </div>
  </AbsoluteFill>
);
