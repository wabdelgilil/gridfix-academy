import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const STRUCTURES = [
  { title: 'المركزية (Centralized)', pro: 'توحيد المهارات والعدد', con: 'بطء الاستجابة للمواقع البعيدة', color: SCADA.amber },
  { title: 'اللامركزية (Area Teams)', pro: 'سرعة استجابة ومعرفة بالمعدة', con: 'تكرار الأدوات وتشتت المعايير', color: SCADA.red },
  { title: 'الهجينة (Hybrid — الأفضل)', pro: 'فرق مناطق سريعة + تخطيط وموثوقية مركزية', con: 'أفضل ممارسة صناعية عالمية', color: SCADA.emerald },
];

export const Ch02Structures: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      unitCode="ORG STRUCTURE // HYBRID MODEL"
      title="الهياكل التنظيمية: المركزي واللامركزي والهجين"
      statusLabel="HYBRID = BEST PRACTICE"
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
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        {STRUCTURES.map((s, idx) => {
          const p = spring({ frame: frame - (12 + idx * 30), fps, config: { damping: 16 } });
          return (
            <div
              key={s.title}
              style={{
                opacity: p,
                padding: 28,
                borderRadius: 14,
                backgroundColor: SCADA.panel,
                border: `2px solid ${s.color}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ fontSize: 26, fontWeight: 900, color: s.color }}>{s.title}</div>
              <div style={{ fontSize: 20, color: SCADA.text, lineHeight: 1.6 }}>✅ {s.pro}</div>
              <div style={{ fontSize: 19, color: SCADA.muted, lineHeight: 1.6 }}>• {s.con}</div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
