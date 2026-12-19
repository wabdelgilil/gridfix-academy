import React from 'react';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch03BottlingConveyor: React.FC<{ subBeats?: Record<string, number> }> = () => {
  return (
    <ScadaFrame
      title="خط التعبئة الحي: الخطر المالي لنقطة الاختناق ($24,000 / ساعة)"
      unitCode="LINE-FILL-02 // BOTTLENECK PRIORITY"
      statusLabel="$24,000 / HR LOST ON STOP"
      statusColor={SCADA.red}
      sheetLabel="SHEET 03 / 06"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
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
            backgroundColor: '#250D12',
            border: `2.5px solid ${SCADA.red}`,
            borderRadius: 12,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 16, color: SCADA.red, fontWeight: 700 }}>
              IRRECOVERABLE LOSS // BOTTLENECK DOWNTIME
            </div>
            <h2 style={{ margin: '12px 0 12px', fontSize: 34, fontWeight: 800 }}>
              ساعة الاختناق الضائعة = ساعة ضائعة من مبيعات المصنع كله!
            </h2>
            <p style={{ margin: 0, fontSize: 22, color: SCADA.muted, lineHeight: 1.6 }}>
              80 زجاجة/دقيقة × 60 دقيقة × $5 ربح للزجاجة:
            </p>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 58, fontWeight: 900, color: SCADA.red }}>
            $24,000 / HR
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
              MAINTENANCE ALLOCATION RULE
            </div>
            <h2 style={{ margin: '12px 0 12px', fontSize: 32, fontWeight: 800 }}>
              أولوية الصيانة التنبؤية (CBM) وقطع الغيار
            </h2>
            <p style={{ margin: 0, fontSize: 22, color: SCADA.muted, lineHeight: 1.6 }}>
              تُوجَّه المجسات المتصلة وقطع الغيار التأمينية إلى معدة التعبئة (الاختناق) أولاً!
            </p>
          </div>
          <div style={{ backgroundColor: SCADA.recess, borderRadius: 8, padding: 18, fontSize: 21, fontWeight: 700, color: SCADA.emerald }}>
            المحطات غير الخانقة تملك طاقة فائضة تعوّض توقفها بسهولة.
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
