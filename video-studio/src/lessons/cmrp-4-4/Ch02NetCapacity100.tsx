import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch02NetCapacity100: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const p2 = spring({ frame: frame - 60, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      unitCode="CAPACITY // 100% SCHEDULING RULE"
      title="قاعدة جدولة 100% من صافي الطاقة وقانون باركنسون"
      statusLabel="NO EMPTY BUFFER"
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
            opacity: p1,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.brandBlue}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 900, color: '#38BDF8' }}>
            صافي الطاقة = الإجمالي − (إجازات + تدريب + اجتماعات)
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 34, fontWeight: 900, color: SCADA.emerald }}>
            400 − (40 + 20 + 10) = 330 HRS
          </div>
          <div style={{ fontSize: 21, color: SCADA.text, lineHeight: 1.65 }}>
            تُجدول الـ <strong>330 ساعة كاملةً (100%)</strong> بأعمال مخططة جاهزة!
          </div>
        </div>

        <div
          style={{
            opacity: p2,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.amber}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 900, color: SCADA.amber }}>قانون باركنسون (Parkinson&apos;s Law)</div>
          <div style={{ fontSize: 21, color: SCADA.text, lineHeight: 1.7 }}>
            العمل يتمدد تلقائياً ليملأ الوقت المتاح! جدولة 70% فقط تسبب تباطؤاً لا شعورياً. وعند طارئ حقيقي نزيح عملاً منخفض الأولوية.
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
