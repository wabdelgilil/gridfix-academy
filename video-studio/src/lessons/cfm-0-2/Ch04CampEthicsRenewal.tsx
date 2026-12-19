import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const STEPS = [
  { step: '01', title: 'التقديم عبر CAMP', detail: 'رفع الخبرة والتعليم ودفع الرسوم', color: SCADA.brandBlue },
  { step: '02', title: 'حجز Prometric', detail: 'حجز الجلسة خلال مهلة الموافقة', color: SCADA.amber },
  { step: '03', title: 'شرط 30 يوماً', detail: 'إتمام تقييم الأخلاقيات بعد النجاح', color: SCADA.red },
  { step: '04', title: 'تجديد كل 3 سنوات', detail: 'إعادة تقييم الأخلاقيات كل 6 سنوات', color: SCADA.emerald },
];

export const Ch04CampEthicsRenewal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      title="مسار التقديم عبر CAMP والتزامات ما بعد النجاح"
      unitCode="CAMP // ETHICS & RENEWAL"
      statusLabel="TIMELINE ACTIVE"
      statusColor={SCADA.amber}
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
          {STEPS.map((s, idx) => {
            const sIn = spring({ frame: frame - (10 + idx * 14), fps, config: { damping: 16 } });
            return (
              <div
                key={s.step}
                style={{
                  opacity: sIn,
                  transform: `translateY(${interpolate(sIn, [0, 1], [24, 0])}px)`,
                  backgroundColor: SCADA.panel,
                  border: `1.5px solid ${SCADA.border}`,
                  borderTop: `6px solid ${s.color}`,
                  borderRadius: 10,
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 18, fontWeight: 800, color: s.color }}>
                  STEP {s.step}
                </span>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 26, fontWeight: 800, color: SCADA.text }}>
                  {s.title}
                </div>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 19, color: SCADA.muted, lineHeight: 1.5 }}>
                  {s.detail}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: SCADA.recess,
            border: `1.5px solid ${SCADA.emerald}`,
            borderRadius: 10,
            padding: '16px 24px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 22,
            color: SCADA.text,
          }}
        >
          بعد النجاح تحصل على شارة رقمية رسمية (Digital Badge) للتحقق أمام أصحاب العمل.
        </div>
      </div>
    </ScadaFrame>
  );
};
