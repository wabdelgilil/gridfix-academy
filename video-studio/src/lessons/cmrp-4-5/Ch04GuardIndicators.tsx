import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const GUARDS = [
  { title: 'العمل الإضافي (Overtime)', detail: 'الحد الصحي 5%–10%. تجاوز 20% عرض لسيادة الطوارئ وإرهاق الفريق.', color: SCADA.red },
  { title: 'انحراف التخطيط (Variance)', detail: 'أداة تعلم لتحديث مكتبة الأوقات المعيارية في CMMS، لا أداة عقاب.', color: SCADA.brandBlue },
  { title: 'تقادم الأوامر (Aging > 90d)', detail: 'أي أمر يتجاوز 90 يوماً بلا حركة يُراجع للإلغاء أو إعادة الجدولة.', color: SCADA.amber },
];

export const Ch04GuardIndicators: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      unitCode="GUARD KPIs // OT, VARIANCE & AGING"
      title="المؤشرات الحارسة: العمل الإضافي، الانحراف، وتقادم الأوامر"
      statusLabel="BACKLOG CREDIBILITY"
      statusColor={SCADA.amber}
      sheetLabel="SHEET 04 / 05"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        {GUARDS.map((g, idx) => {
          const p = spring({ frame: frame - (12 + idx * 30), fps, config: { damping: 16 } });
          return (
            <div
              key={g.title}
              style={{
                opacity: p,
                padding: 28,
                borderRadius: 14,
                backgroundColor: SCADA.panel,
                border: `2px solid ${g.color}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ fontSize: 26, fontWeight: 900, color: g.color }}>{g.title}</div>
              <div style={{ fontSize: 21, color: SCADA.text, lineHeight: 1.65 }}>{g.detail}</div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
