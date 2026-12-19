import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

const STAGES = [
  { num: '01', title: 'اكتشاف العمل', detail: 'رصد الخلل وتسجيل طلب عمل (WR)', color: '#38BDF8', delay: 10 },
  { num: '02', title: 'حراسة البوابة', detail: 'اعتماد الحقيقي ودمج المكرر يومياً', color: SCADA.amber, delay: 40 },
  { num: '03', title: 'التخطيط التفصيلي', detail: 'المخطط: ماذا وكيف + قطع الغيار', color: SCADA.brandBlue, delay: 70 },
  { num: '04', title: 'الجدولة والتنسيق', detail: 'المجدول: متى ومن + نافذة الإنتاج', color: SCADA.emerald, delay: 100 },
  { num: '05', title: 'التنفيذ والتغذية', detail: 'تنفيذ حزمة العمل وتسجيل الساعات', color: '#A78BFA', delay: 130 },
  { num: '06', title: 'الإغلاق المالي والفني', detail: 'ترحيل التكلفة وتحديث تاريخ الأصل', color: SCADA.emerald, delay: 160 },
];

export const Ch02SixStagesFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      unitCode="CMMS // 6-STAGE LIFECYCLE"
      title="المراحل الست لدورة حياة أمر الشغل"
      statusLabel="NO WORK OUTSIDE CMMS"
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 02 / 05"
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
          gridTemplateRows: 'repeat(2, 1fr)',
          gap: 22,
          direction: 'rtl',
        }}
      >
        {STAGES.map((st) => {
          const p = spring({ frame: frame - st.delay, fps, config: { damping: 16 } });
          return (
            <div
              key={st.num}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 20}px)`,
                padding: 24,
                borderRadius: 14,
                backgroundColor: SCADA.panel,
                border: `2px solid ${st.color}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: IBM_MONO, fontSize: 34, fontWeight: 900, color: st.color }}>{st.num}</span>
                <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: st.color }} />
              </div>
              <div>
                <div style={{ fontSize: 27, fontWeight: 900, color: SCADA.text }}>{st.title}</div>
                <div style={{ fontSize: 20, color: SCADA.muted, marginTop: 8, lineHeight: 1.5 }}>{st.detail}</div>
              </div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
