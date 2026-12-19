import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const PHASES = [
  { step: '01', title: 'الأربعاء / الخميس', desc: 'اعتماد الجدول المشترك' },
  { step: '02', title: '+24 ساعة', desc: 'تجميع القطع Kitting بالمستودع' },
  { step: '03', title: 'قبل النافذة', desc: 'العزل والتبريد والتصاريح' },
  { step: '04', title: 'التنفيذ والتسليم', desc: 'بدء فوري وتسليم بالموعد' },
];

export const Ch04WeeklyCycleTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      unitCode="WEEKLY CYCLE // HANDSHAKE TO HANDOVER"
      title="دورة الجدولة الأسبوعية: من المصافحة إلى التسليم"
      statusLabel="SYNCHRONIZED EXECUTION"
      statusColor={SCADA.brandBlue}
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
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 20,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        {PHASES.map((ph, idx) => {
          const p = spring({ frame: frame - (12 + idx * 30), fps, config: { damping: 16 } });
          return (
            <div
              key={ph.step}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 20}px)`,
                padding: 24,
                borderRadius: 14,
                backgroundColor: SCADA.panel,
                border: `2px solid ${SCADA.brandBlue}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ fontFamily: 'monospace', fontSize: 32, fontWeight: 900, color: '#38BDF8' }}>{ph.step}</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: SCADA.text }}>{ph.title}</div>
              <div style={{ fontSize: 19, color: SCADA.muted, lineHeight: 1.5 }}>{ph.desc}</div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
