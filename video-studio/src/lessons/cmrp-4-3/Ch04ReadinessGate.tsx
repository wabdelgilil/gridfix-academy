import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch04ReadinessGate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const p2 = spring({ frame: frame - 60, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      unitCode="GATE // NO KIT = NO SCHEDULE"
      title="قاعدة الجاهزية قبل الجدولة ودقة تقدير الساعات"
      statusLabel="100% READY TO SCHEDULE"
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
          gridTemplateColumns: '1fr 1fr',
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
            border: `2px solid ${SCADA.red}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 900, color: SCADA.red }}>ممنوع جدولة عمل غير جاهز!</div>
          <div style={{ fontSize: 21, color: SCADA.text, lineHeight: 1.7 }}>
            يحظر جدولة أي أمر شغل لم تكتمل حزمته ولم تصل قطعه للمستودع. فتح المعدة ثم اكتشاف غياب القطعة هو أسوأ هدر ممكن!
          </div>
        </div>

        <div
          style={{
            opacity: p2,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.brandBlue}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 900, color: '#38BDF8' }}>تحديث مكتبة الأوقات المعيارية</div>
          <div style={{ fontSize: 21, color: SCADA.text, lineHeight: 1.7 }}>
            دقة تقدير الساعات عمود الجدولة الفقري؛ لذا نراجع انحراف التخطيط دورياً لتحديث الأوقات المعيارية في نظام CMMS.
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
