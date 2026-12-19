import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch02WrenchTimeDouble: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      unitCode="KPI 01 // WRENCH TIME"
      title="زمن المفتاح (Wrench Time): ضعف الإنتاجية بلا جهد إضافي"
      statusLabel="REMOVE OBSTACLES"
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
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        <div
          style={{
            opacity: p,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.red}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: SCADA.red }}>المصنع غير المخطط</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 900, color: SCADA.red }}>25% – 35%</div>
          <div style={{ fontSize: 20, color: SCADA.muted, lineHeight: 1.6 }}>
            نحو ساعتين إلى ساعتين ونصف فقط في وردية 8 ساعات؛ والباقي انتظار قطع وتصاريح.
          </div>
        </div>

        <div
          style={{
            opacity: p,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.emerald}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: SCADA.emerald }}>مصنع النخبة (التخطيط + Kitting)</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 44, fontWeight: 900, color: SCADA.emerald }}>55% – 65%</div>
          <div style={{ fontSize: 20, color: SCADA.text, lineHeight: 1.6 }}>
            لا تطلب من الفنيين جهداً بدنياً أكبر… بل عوائق أقل!
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
