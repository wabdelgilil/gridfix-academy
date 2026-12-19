import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const FAMILIES = [
  { title: 'التشغيل والصيانة', sub: 'HVAC & MEP / PM & CM', tag: 'O&M', color: SCADA.brandBlue },
  { title: 'عقود الخدمات', sub: 'Cleaning, Security, Vendors', tag: 'SLA', color: SCADA.emerald },
  { title: 'الماليات والميزانيات', sub: 'OPEX, CAPEX & Cost Control', tag: 'FIN', color: SCADA.amber },
  { title: 'تخطيط المساحات', sub: 'Space Allocation & Utilization', tag: 'SPC', color: SCADA.brandBlue },
  { title: 'الطاقة والاستدامة', sub: 'Energy Efficiency & IAQ', tag: 'ESG', color: SCADA.emerald },
  { title: 'المخاطر والطوارئ', sub: 'EHS & Business Continuity', tag: 'BCP', color: SCADA.red },
];

export const Ch02ScopeFamilies: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      title="نطاق عمل مدير المنشأة — 6 عائلات تشغيلية واستراتيجية"
      unitCode="CFM-01 // SCOPE MATRIX"
      statusLabel="ACTIVE OPS"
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
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 38, fontWeight: 800, color: SCADA.text, margin: 0 }}>
            منطق القرار الواحد عبر 6 مجالات
          </h2>
          <span
            style={{
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: 16,
              color: SCADA.amber,
              border: `1px solid ${SCADA.amber}`,
              padding: '6px 14px',
              borderRadius: 6,
            }}
          >
            MYTH BUSTED: NOT JUST CLEANING & REPAIRS
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {FAMILIES.map((f, idx) => {
            const cardIn = spring({ frame: frame - (12 + idx * 12), fps, config: { damping: 16 } });
            return (
              <div
                key={f.tag}
                style={{
                  opacity: cardIn,
                  transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])})`,
                  backgroundColor: SCADA.panel,
                  border: `1.5px solid ${SCADA.border}`,
                  borderRight: `6px solid ${f.color}`,
                  borderRadius: 10,
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 15, fontWeight: 700, color: f.color }}>
                  DOMAIN // {f.tag}
                </span>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 28, fontWeight: 800, color: SCADA.text }}>
                  {f.title}
                </div>
                <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, color: SCADA.muted }}>
                  {f.sub}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: SCADA.recess,
            border: `1px solid ${SCADA.border}`,
            borderRadius: 8,
            padding: '14px 20px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 21,
            color: SCADA.text,
          }}
        >
          مثال يومي: بلاغ مصعد متوقف + تحضير ميزانية تشغيلية + مراجعة تقرير الطاقة — المهارة المشتركة هي منطق القرار.
        </div>
      </div>
    </ScadaFrame>
  );
};
