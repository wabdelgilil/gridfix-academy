import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const STEPS = [
  '1. خلق الإحساس بالإلحاح (الخطوة الإلزامية الأولى)',
  '2. تشكيل التحالف القيادي الموجه',
  '3. بناء الرؤية الواضحة',
  '4. توصيل الرؤية عبر كل قناة',
  '5. تمكين العاملين وإزالة العقبات',
  '6. تحقيق مكاسب سريعة (60–90 يوماً)',
  '7. ترسيخ المكتسبات وعدم إعلان نصر مبكر',
  '8. تثبيت الثقافة الجديدة في الترقية والتوظيف',
];

export const Ch02Kotter8Steps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame unitCode="KOTTER // 8 TRANSFORMATION STEPS" title="نموذج كوتر للخطوات الثماني للتحول المؤسسي" statusLabel="URGENCY IS ALWAYS STEP 1" statusColor={SCADA.amber} sheetLabel="SHEET 02 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, alignItems: 'center', direction: 'rtl' }}>
        {STEPS.map((st, idx) => {
          const p = spring({ frame: frame - (10 + idx * 14), fps, config: { damping: 16 } });
          return (
            <div key={st} style={{ opacity: p, padding: '16px 20px', borderRadius: 12, backgroundColor: SCADA.panel, border: `1.5px solid ${idx === 0 || idx === 5 ? SCADA.amber : SCADA.brandBlue}`, fontSize: 21, fontWeight: 800, color: SCADA.text }}>
              {st}
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
