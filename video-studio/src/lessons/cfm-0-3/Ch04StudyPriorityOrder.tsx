import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch04StudyPriorityOrder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      title="قاعدة ترتيب التعلّم الذكي مع تساوي الأوزان"
      unitCode="STUDY STRATEGY // PRIORITY"
      statusLabel="BALANCED COVERAGE"
      statusColor={SCADA.brandBlue}
      sheetLabel="SHEET 04 / 05"
    >
      <div
        dir="rtl"
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, opacity: cardIn }}>
          {[
            { tier: 'المرحلة 1', title: 'العمود الفقري', items: 'عمليات المنشأة (B) + الماليات (D)', color: SCADA.brandBlue },
            { tier: 'المرحلة 2', title: 'المجالات الداعمة', items: 'المخاطر (C) + الجودة (G) + البيانات (I)', color: SCADA.amber },
            { tier: 'المرحلة 3', title: 'التكامل الاستراتيجي', items: 'العقارات (H) + الاستدامة (E) + القيادة (A/F) + المشاريع (J)', color: SCADA.emerald },
          ].map((p) => (
            <div
              key={p.tier}
              style={{
                backgroundColor: SCADA.panel,
                border: `1.5px solid ${SCADA.border}`,
                borderTop: `6px solid ${p.color}`,
                borderRadius: 12,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 16, fontWeight: 700, color: p.color }}>
                {p.tier}
              </span>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 28, fontWeight: 800, color: SCADA.text }}>
                {p.title}
              </div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 20, color: SCADA.muted, lineHeight: 1.5 }}>
                {p.items}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            backgroundColor: SCADA.recess,
            border: `1.5px solid ${SCADA.amber}`,
            borderRadius: 10,
            padding: '16px 24px',
            fontFamily: 'Cairo, sans-serif',
            fontSize: 22,
            color: SCADA.text,
          }}
        >
          تغطية عريضة بلا فجوات تهزم التعمق المفرط في مجال واحد على حساب البقية.
        </div>
      </div>
    </ScadaFrame>
  );
};
