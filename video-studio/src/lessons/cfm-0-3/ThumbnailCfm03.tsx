import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, SCADA } from '../../design/tokens';

interface ThumbnailCfm03Props {
  variant?: 'landscape' | 'vertical';
}

export const ThumbnailCfm03: React.FC<ThumbnailCfm03Props> = ({ variant = 'landscape' }) => {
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
        border: `8px solid ${SCADA.emerald}`,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 26, color: SCADA.emerald, fontWeight: 800 }}>
          CFM 0.3 // 10 DOMAINS MAP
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
          المجالات العشرة في امتحان CFM
        </h1>
        <div style={{ fontSize: isVertical ? 42 : 38, fontWeight: 800, color: SCADA.amber }}>
          أوزان متساوية 10% لكل مجال • كيف ترتب مذاكرتك؟
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isVertical ? 'repeat(2, 1fr)' : 'repeat(5, 1fr)', gap: 12 }}>
        {['A القيادة', 'B العمليات', 'C المخاطر', 'D الماليات', 'E-J بقية المجالات'].map((item) => (
          <div
            key={item}
            style={{
              backgroundColor: SCADA.panel,
              border: `2px solid ${SCADA.emerald}`,
              borderRadius: 12,
              padding: '16px 12px',
              textAlign: 'center',
              fontSize: 24,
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
