import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const WHYS = [
  { q: '1. لماذا توقفت المضخة؟', a: 'لأن المحمل قفل وتكسر العمود.', color: SCADA.red, delay: 15 },
  { q: '2. لماذا قفل المحمل؟', a: 'لعدم وجود شحم كافٍ (جفاف واحتكاك).', color: SCADA.red, delay: 50 },
  { q: '3. لماذا لم يُشحَّم؟', a: 'لأن الفني تخطاه في الجولة الوقائية.', color: SCADA.amber, delay: 85 },
  { q: '4. لماذا تخطاه؟', a: 'نقطة التشحيم مخفية خلف الغطاء بلا إجراء مكتوب.', color: SCADA.amber, delay: 120 },
  { q: '5. لماذا لا توجد إجراءات؟', a: 'لا يوجد قسم تخطيط ولا سياسة بطاقات مهام (Job Packages).', color: SCADA.emerald, delay: 155 },
];

const TRIGGERS = [
  { title: 'السلامة والبيئة', desc: 'أي حادث يمس سلامة الأفراد أو مخالفة بيئية خطيرة.' },
  { title: 'الحد المالي المعتمد', desc: 'أي عطل تتجاوز خسائره 10,000 دولار (أو السقف المعتمد).' },
  { title: 'التكرار على أصل حرج', desc: 'تكرر العطل 3 مرات خلال شهر على أصل من الفئة الأولى.' },
];

export const Ch04FiveWhysTriggers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      unitCode="5-WHYS & TRIGGER CRITERIA"
      title="تقنية الأسئلة الخمسة ومعايير إطلاق التحقيق"
      statusLabel="AVOID ANALYSIS PARALYSIS"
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
          gridTemplateColumns: '1.25fr 0.85fr',
          gap: 28,
          alignItems: 'stretch',
          direction: 'rtl',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: '#38BDF8' }}>
            سلسلة الأسئلة الخمسة (5-Whys) — حتى الجذر الإداري
          </div>
          {WHYS.map((item) => {
            const p = spring({ frame: frame - item.delay, fps, config: { damping: 16 } });
            return (
              <div
                key={item.q}
                style={{
                  opacity: p,
                  transform: `translateY(${(1 - p) * 16}px)`,
                  padding: '14px 18px',
                  borderRadius: 10,
                  backgroundColor: SCADA.panel,
                  borderRight: `5px solid ${item.color}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <div style={{ fontSize: 19, fontWeight: 900, color: item.color }}>{item.q}</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: SCADA.text }}>{item.a}</div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 22,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.amber}`,
          }}
        >
          <div>
            <div style={{ fontFamily: 'monospace', fontSize: 14, color: SCADA.amber, fontWeight: 700 }}>
              AVOID ANALYSIS PARALYSIS
            </div>
            <h3 style={{ margin: '6px 0 10px', fontSize: 26, fontWeight: 900, color: SCADA.text }}>
              متى نطلق تحقيقاً جذرياً؟
            </h3>
            <p style={{ margin: 0, fontSize: 18, color: SCADA.muted, lineHeight: 1.55 }}>
              التحقيق لكل مسمار ينكسر يسبب <strong>الشلل التحليلي</strong>؛ نلتزم بثلاثة معايير إطلاق واضحة:
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {TRIGGERS.map((t, idx) => {
              const tp = spring({ frame: frame - (200 + idx * 35), fps, config: { damping: 16 } });
              return (
                <div
                  key={t.title}
                  style={{
                    opacity: tp,
                    padding: '14px 16px',
                    borderRadius: 10,
                    backgroundColor: 'rgba(15, 23, 42, 0.75)',
                    border: `1px solid ${'#38BDF8'}55`,
                  }}
                >
                  <div style={{ fontSize: 19, fontWeight: 900, color: '#38BDF8' }}>{t.title}</div>
                  <div style={{ fontSize: 17, color: SCADA.text, marginTop: 4, lineHeight: 1.45 }}>{t.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
