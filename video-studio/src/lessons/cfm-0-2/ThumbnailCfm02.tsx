import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, SCADA } from '../../design/tokens';

interface ThumbnailCfm02Props {
  variant?: 'landscape' | 'vertical';
}

export const ThumbnailCfm02: React.FC<ThumbnailCfm02Props> = ({ variant = 'landscape' }) => {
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
        border: `8px solid ${SCADA.amber}`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 26, color: SCADA.amber, fontWeight: 800 }}>
          CFM 0.2 // IFMA ROADMAP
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
        <h1 style={{ fontSize: isVertical ? 72 : 66, fontWeight: 900, color: SCADA.text, margin: 0, lineHeight: 1.2 }}>
          شروط شهادة CFM وهيكل الامتحان
        </h1>
        <div style={{ fontSize: isVertical ? 42 : 38, fontWeight: 800, color: SCADA.emerald }}>
          3 سنوات vs 5 سنوات خبرة • 120 سؤالاً • شرط 30 يوماً
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isVertical ? '1fr' : 'repeat(3, 1fr)', gap: 16 }}>
        {['120 سؤالاً (100 محسوب)', 'تقييم أخلاقيات 30 يوماً', 'تجديد كل 3 سنوات'].map((item) => (
          <div
            key={item}
            style={{
              backgroundColor: SCADA.panel,
              border: `2px solid ${SCADA.amber}`,
              borderRadius: 12,
              padding: '18px 16px',
              textAlign: 'center',
              fontSize: 28,
              fontWeight: 900,
              color: SCADA.text,
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
