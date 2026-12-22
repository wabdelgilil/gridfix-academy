import React from 'react';
import { AbsoluteFill } from 'remotion';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const ThumbnailPmp12: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PMP_THEME.warRoomBg, color: PMP_THEME.warRoomText, fontFamily: IBM_ARABIC, direction: 'rtl', padding: 56, justifyContent: 'space-between', border: `6px solid ${PMP_THEME.goldBright}` }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ backgroundColor: PMP_THEME.emeraldDeep, color: '#FFF', padding: '8px 20px', fontSize: 24, fontWeight: 800 }}>كورس PMP 2026 — الدرس 1.2</span>
      <span style={{ fontFamily: IBM_MONO, fontSize: 22, color: PMP_THEME.goldBright, fontWeight: 700 }}>GRIDFIX ACADEMY</span>
    </div>
    <div style={{ fontSize: 60, fontWeight: 900, lineHeight: 1.25 }}>تسليم القيمة (Value Delivery)<br /><span style={{ color: PMP_THEME.goldBright }}>أبعاد القيمة الـ 5 وخطة المنافع</span></div>
    <div style={{ fontSize: 24, fontWeight: 700, color: PMP_THEME.emerald }}>academy.gridfix.net</div>
  </AbsoluteFill>
);
