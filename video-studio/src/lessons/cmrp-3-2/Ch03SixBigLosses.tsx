import React from 'react';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

const LOSSES = [
  { group: 'AVAILABILITY', title: '1. الأعطال المفاجئة + 2. الضبط والتبديل', fix: 'العلاج: تقنية SMED (أقل من 10 دقائق)', color: '#38BDF8' },
  { group: 'PERFORMANCE', title: '3. التوقفات الدقيقة (<5 د) + 4. البطء', fix: 'انحشار 15–30 ثانية يسرق 2–3 ساعات يومياً!', color: SCADA.amber },
  { group: 'QUALITY', title: '5. خردة بدء التشغيل + 6. عيوب الإنتاج', fix: 'ضبط الإحماء الحراري وصيانة القوالب', color: SCADA.red },
];

export const Ch03SixBigLosses: React.FC<{ subBeats?: Record<string, number> }> = () => {
  return (
    <ScadaFrame
      title="الخسائر الست الكبرى في TPM والعدو الخفي (التوقفات الدقيقة)"
      unitCode="TPM // SIX BIG LOSSES & SMED"
      statusLabel="MINOR STOPS = HIDDEN ENEMY"
      statusColor={SCADA.amber}
      sheetLabel="SHEET 03 / 05"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        {LOSSES.map((l) => (
          <div
            key={l.group}
            style={{
              backgroundColor: SCADA.panel,
              border: `2px solid ${l.color}`,
              borderRadius: 12,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: l.color }}>
                {l.group} LOSSES
              </div>
              <h2 style={{ margin: '12px 0 12px', fontSize: 28, fontWeight: 800, lineHeight: 1.4 }}>
                {l.title}
              </h2>
            </div>
            <div style={{ backgroundColor: SCADA.recess, borderRadius: 8, padding: 18, fontSize: 21, fontWeight: 700, color: l.color }}>
              {l.fix}
            </div>
          </div>
        ))}
      </div>
    </ScadaFrame>
  );
};
