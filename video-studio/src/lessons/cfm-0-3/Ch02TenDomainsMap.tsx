import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const DOMAINS = [
  ['A', 'القيادة والاستراتيجية'],
  ['B', 'عمليات المنشأة'],
  ['C', 'إدارة المخاطر'],
  ['D', 'الماليات والأعمال'],
  ['E', 'الاستدامة'],
  ['F', 'التواصل'],
  ['G', 'الجودة'],
  ['H', 'العقارات'],
  ['I', 'تقنية المعلومات والبيانات'],
  ['J', 'إدارة المشاريع'],
];

export const Ch02TenDomainsMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      title="المجالات العشرة المعتمدة في مواصفة CFM (A — J)"
      unitCode="IFMA // 10 DOMAINS"
      statusLabel="10 Qs EACH"
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 02 / 05"
    >
      <div
        dir="rtl"
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 14,
          alignContent: 'center',
        }}
      >
        {DOMAINS.map(([code, name], idx) => {
          const itemIn = spring({ frame: frame - (6 + idx * 6), fps, config: { damping: 16 } });
          return (
            <div
              key={code}
              style={{
                opacity: itemIn,
                transform: `translateY(${interpolate(itemIn, [0, 1], [16, 0])}px)`,
                backgroundColor: SCADA.panel,
                border: `1.5px solid ${SCADA.border}`,
                borderRadius: 10,
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span
                  style={{
                    fontFamily: 'IBM Plex Mono, monospace',
                    fontSize: 22,
                    fontWeight: 900,
                    color: SCADA.bg,
                    backgroundColor: SCADA.brandBlue,
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {code}
                </span>
                <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 24, fontWeight: 800, color: SCADA.text }}>
                  {name}
                </span>
              </div>
              <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, color: SCADA.amber, fontWeight: 700 }}>
                10 Qs
              </span>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
