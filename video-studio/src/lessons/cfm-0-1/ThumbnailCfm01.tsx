import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, SCADA } from '../../design/tokens';

interface ThumbnailCfm01Props {
  variant?: 'landscape' | 'vertical';
}

export const ThumbnailCfm01: React.FC<ThumbnailCfm01Props> = ({ variant = 'landscape' }) => {
  const isVertical = variant === 'vertical';
  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        backgroundColor: SCADA.bg,
        padding: isVertical ? 56 : 48,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Cairo, sans-serif',
        border: `8px solid ${SCADA.brandBlue}`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 26, color: SCADA.amber, fontWeight: 800 }}>
          CFM 0.1 // IFMA & ISO 41001
        </span>
        <span
          style={{
            backgroundColor: EDITORIAL.brandBlue,
            color: '#fff',
            padding: '8px 20px',
            borderRadius: 8,
            fontSize: 24,
            fontWeight: 800,
          }}
        >
          GridFix Academy
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <h1 style={{ fontSize: isVertical ? 76 : 68, fontWeight: 900, color: SCADA.text, margin: 0, lineHeight: 1.2 }}>
          ما هي إدارة المنشآت؟
        </h1>
        <div style={{ fontSize: isVertical ? 44 : 40, fontWeight: 800, color: SCADA.emerald }}>
          الركائز الـ 4 + لغة الـ KPIs أمام الإدارة العليا
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isVertical ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: 16 }}>
        {['المكان', 'الناس', 'الأعمال', 'التقنية'].map((p) => (
          <div
            key={p}
            style={{
              backgroundColor: SCADA.panel,
              border: `2px solid ${SCADA.brandBlue}`,
              borderRadius: 12,
              padding: '18px 16px',
              textAlign: 'center',
              fontSize: 32,
              fontWeight: 900,
              color: SCADA.text,
            }}
          >
            {p}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
