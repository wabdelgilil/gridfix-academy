import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch04FeedbackClosure: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: frame - 12, fps, config: { damping: 16 } });
  const p2 = spring({ frame: frame - 75, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      unitCode="CMMS // FEEDBACK & CLOSURE"
      title="التغذية الراجعة والإغلاق يغلقان دائرة التعلم"
      statusLabel="CLOSE THE WORK ORDER PROPERLY"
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
            border: `2px solid ${SCADA.brandBlue}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 900, color: '#38BDF8' }}>التغذية الراجعة للفني (Craft Feedback)</div>
          <div style={{ fontSize: 20, color: SCADA.red, fontWeight: 800 }}>
            ❌ ليست عبارة إنشائية مثل: «تم الإصلاح بنجاح»
          </div>
          <div style={{ fontSize: 21, color: SCADA.text, lineHeight: 1.7 }}>
            ✅ بل بيانات هندسية دقيقة: الساعات الفعلية، القطع المستبدلة وحالتها، السبب الظاهري، وأسباب تجاوز الوقت المخطط.
          </div>
        </div>

        <div
          style={{
            opacity: p2,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.red}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 900, color: SCADA.amber }}>خطر تأخير إغلاق أمر الشغل</div>
          <div style={{ fontSize: 21, color: SCADA.text, lineHeight: 1.7 }}>
            ترك أمر الشغل مفتوحاً يحوله إلى <strong>وعاء مالي مفتوح</strong> تتسرب إليه ساعات وقطع لا تخصه، ويشوه مؤشر الأعمال المتراكمة (Backlog)!
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
