import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch04PencilWhipping: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame unitCode="DIAGNOSIS // PENCIL WHIPPING & MTTR" title="فخ الامتحان: التزام وقائي 98% مع انفجار الأعطال!" statusLabel="CHECK RCM & KITTING" statusColor={SCADA.red} sheetLabel="SHEET 04 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.red}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.red }}>التأشير الشكلي (Pencil Whipping)</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 12, lineHeight: 1.65 }}>
            إغلاق ورقي لبطاقات PM دون فحص حقيقي، أو مهام وقائية غير مبنية على RCM تزيد التدخل البشري والأعطال!
          </div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${SCADA.brandBlue}` }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: '#38BDF8' }}>علاج ارتفاع MTTR</div>
          <div style={{ fontSize: 20, color: SCADA.text, marginTop: 12, lineHeight: 1.65 }}>
            تجهيز القطع مسبقاً (Kitting)، تحسين حزم العمل وSOPs، سهولة الوصول، وتدريب الفنيين — لا معاقبة الورديات!
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
