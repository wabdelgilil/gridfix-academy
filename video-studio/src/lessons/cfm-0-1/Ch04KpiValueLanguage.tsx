import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const KPIS = [
  { name: 'الموثوقية', metric: '99.4%', desc: 'هل الأنظمة الحرجة مستقرة وقت الحاجة؟', color: SCADA.brandBlue },
  { name: 'رضا الشاغلين', metric: '92%', desc: 'هل الموظفون مرتاحون ومنتجون؟', color: SCADA.emerald },
  { name: 'كفاءة التكلفة', metric: '-14%', desc: 'هل ننفق بكفاءة مقابل القيمة؟', color: SCADA.amber },
  { name: 'إدارة المخاطر', metric: '100%', desc: 'هل المنشأة مستعدة وممتثلة؟', color: SCADA.red },
];

export const Ch04KpiValueLanguage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      title="لغة النتائج (KPIs): كيف تُقنع الإدارة العليا بقيمة الـ FM؟"
      unitCode="EXECUTIVE DASHBOARD // KPIs"
      statusLabel="VALUE PROVEN"
      statusColor={SCADA.brandBlue}
      sheetLabel="SHEET 04 / 05"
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
        <div>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontSize: 38, fontWeight: 800, color: SCADA.text, margin: 0 }}>
            الـ FM لغة النتائج... لا لغة حجم النشاط
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {KPIS.map((k, idx) => {
            const kIn = spring({ frame: frame - (12 + idx * 14), fps, config: { damping: 16 } });
            return (
              <div
                key={k.name}
                style={{
                  opacity: kIn,
                  transform: `translateY(${interpolate(kIn, [0, 1], [24, 0])}px)`,
                  backgroundColor: SCADA.panel,
                  border: `1.5px solid ${SCADA.border}`,
                  borderTop: `6px solid ${k.color}`,
                  borderRadius: 10,
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 42, fontWeight: 800, color: k.color }}>
                  {k.metric}
                </div>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 26, fontWeight: 800, color: SCADA.text }}>
                  {k.name}
                </div>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 19, color: SCADA.muted, lineHeight: 1.5 }}>
                  {k.desc}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: SCADA.recess,
            border: `1.5px solid ${SCADA.amber}`,
            borderRadius: 10,
            padding: '16px 24px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 22,
            fontWeight: 700,
            color: SCADA.text,
          }}
        >
          أفضل مدير منشأة هو الذي يجعل عمله غير مرئي لأن كل شيء يعمل بسلاسة دون انقطاع.
        </div>
      </div>
    </ScadaFrame>
  );
};
