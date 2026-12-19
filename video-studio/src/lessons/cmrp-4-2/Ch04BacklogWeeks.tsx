import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch04BacklogWeeks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const p2 = spring({ frame: frame - 65, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      unitCode="BACKLOG // CREW-WEEKS"
      title="قياس الأعمال المتراكمة بالأسابيع والنسبة الاستباقية"
      statusLabel="HEALTHY BACKLOG = 2 TO 6 WEEKS"
      statusColor={SCADA.emerald}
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
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: 28,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        <div
          style={{
            opacity: p1,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.brandBlue}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 900, color: '#38BDF8' }}>
            التراكم = إجمالي الساعات الجاهزة ÷ طاقة الفريق الأسبوعية
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 38, fontWeight: 900, color: SCADA.emerald }}>
            4,000 ÷ 1,000 = 4.0 WEEKS
          </div>
          <div style={{ fontSize: 20, color: SCADA.text, lineHeight: 1.65 }}>
            • المعدل العالمي الصحي: <strong>2 إلى 6 أسابيع</strong>
            <br />• أقل من أسبوعين: عمالة عاطلة بلا مخزون عمل
            <br />• أكثر من 6 أسابيع: تأخر خطير وتراكم أعطال
          </div>
        </div>

        <div
          style={{
            opacity: p2,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.emerald}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.emerald }}>النسبة الاستباقية في مصانع النخبة</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 42, fontWeight: 900, color: SCADA.text }}>
            80% – 85% PROACTIVE
          </div>
          <div style={{ fontSize: 20, color: SCADA.muted, lineHeight: 1.6 }}>
            ولا تتجاوز الطوارئ التفاعلية <strong>15% – 20%</strong>. انقلاب هذه النسبة علامة انهيار إداري في الجدولة!
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
