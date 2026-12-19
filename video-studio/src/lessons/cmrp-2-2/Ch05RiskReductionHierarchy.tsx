import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

const STEPS = [
  {
    rank: '01',
    varName: 'SEVERITY (S)',
    title: 'أولاً: خفض الشدة بإعادة التصميم (Redesign)',
    detail: 'الإجراء الوحيد الذي يغيّر طبيعة العطل نفسها (مثل مانع تسرب مزدوج بسائل حاجز).',
    color: SCADA.red,
  },
  {
    rank: '02',
    varName: 'OCCURRENCE (O)',
    title: 'ثانياً: خفض الحدوث بتحسين المواد والتزييت',
    detail: 'رفع الدقة الميكانيكية (المحاذاة والاتزان) ومنع التلوث لإطالة العمر التشغيلي.',
    color: SCADA.amber,
  },
  {
    rank: '03',
    varName: 'DETECTION (D)',
    title: 'ثالثاً: تحسين الكشف بمجسات الصيانة التنبؤية (CBM)',
    detail: 'المجسات تنذر مبكراً قبل الانهيار، لكنها لا تمنع وقوع العطل بذاتها.',
    color: '#38BDF8',
  },
];

export const Ch05RiskReductionHierarchy: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const occStart = subBeats?.occ ?? 360;
  const detStart = subBeats?.det ?? 720;
  const starts = [0, occStart, detStart];

  return (
    <ScadaFrame
      title="الترتيب الهندسي الصحيح لخفض الخطر (S → O → D)"
      unitCode="FMEA // ACTION HIERARCHY"
      statusLabel="REDESIGN FIRST"
      statusColor={SCADA.amber}
      sheetLabel="SHEET 05 / 07"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        {STEPS.map((s, idx) => {
          const op = interpolate(frame, [starts[idx], starts[idx] + 25], [0.25, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={s.rank}
              style={{
                flex: 1,
                backgroundColor: SCADA.panel,
                border: `2px solid ${frame >= starts[idx] ? s.color : SCADA.border}`,
                borderRadius: 12,
                padding: '24px 32px',
                opacity: op,
                display: 'flex',
                alignItems: 'center',
                gap: 28,
              }}
            >
              <div
                style={{
                  minWidth: 90,
                  height: 90,
                  borderRadius: 12,
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: `2px solid ${s.color}`,
                  fontFamily: IBM_MONO,
                  fontSize: 34,
                  fontWeight: 900,
                  color: s.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s.rank}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: s.color, fontWeight: 700 }}>
                  {s.varName}
                </div>
                <h2 style={{ margin: '6px 0 8px', fontSize: 30, fontWeight: 800 }}>{s.title}</h2>
                <p style={{ margin: 0, fontSize: 21, color: SCADA.muted }}>{s.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
