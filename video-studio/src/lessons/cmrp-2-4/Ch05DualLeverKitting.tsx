import React from 'react';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch05DualLeverKitting: React.FC<{ subBeats?: Record<string, number> }> = () => {
  return (
    <ScadaFrame
      title="المزيج المثالي ورفع الإتاحة من الجهتين (MTBF ↑ + MTTR ↓)"
      unitCode="STRATEGY // RELIABILITY + KITTING"
      statusLabel="DUAL-LEVER OPTIMIZATION"
      statusColor={SCADA.amber}
      sheetLabel="SHEET 05 / 07"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 28,
        }}
      >
        <div
          style={{
            backgroundColor: SCADA.panel,
            border: `2px solid #38BDF8`,
            borderRadius: 12,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 16, color: '#38BDF8', fontWeight: 700 }}>
              LEVER 01 // INCREASE MTBF (RELIABILITY)
            </div>
            <h2 style={{ margin: '12px 0 12px', fontSize: 34, fontWeight: 800 }}>
              رفع البسط: إطالة الزمن بين الأعطال
            </h2>
            <p style={{ margin: 0, fontSize: 22, color: SCADA.muted, lineHeight: 1.6 }}>
              عبر المراقبة المشروطة (CBM)، التزييت الدقيق، وضبط المحاذاة والاتزان لمنع تكرار
              الأعطال.
            </p>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 26, fontWeight: 900, color: '#38BDF8' }}>
            MTBF ↑ = FEWER FAILURES
          </div>
        </div>

        <div
          style={{
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.emerald}`,
            borderRadius: 12,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 16, color: SCADA.emerald, fontWeight: 700 }}>
              LEVER 02 // REDUCE MTTR (MAINTAINABILITY)
            </div>
            <h2 style={{ margin: '12px 0 12px', fontSize: 34, fontWeight: 800 }}>
              خفض المقام: تسريع الإصلاح المخطط
            </h2>
            <p style={{ margin: 0, fontSize: 22, color: SCADA.muted, lineHeight: 1.6 }}>
              عبر التخطيط المسبق، حزم العمل المجهزة (Kitting)، توفر قطع الغيار، وتدريب الفنيين.
            </p>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 26, fontWeight: 900, color: SCADA.emerald }}>
            MTTR ↓ = FASTER RECOVERY
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
