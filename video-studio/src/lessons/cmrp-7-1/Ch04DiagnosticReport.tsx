import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const RULES = [
  { r: 'أقل من 50%', action: 'أعد دروس الركيزة كاملة', c: SCADA.red },
  { r: '50% – 70%', action: 'راجع الخلاصات والأخطاء فقط', c: SCADA.amber },
  { r: 'فوق 70%', action: 'جاهز! جولة قصيرة 20 سؤالاً قبل الامتحان', c: SCADA.emerald },
];

export const Ch04DiagnosticReport: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame unitCode="DIAGNOSTIC // 70% PASS THRESHOLD" title="كيف تقرأ تقريرك التشخيصي وتبني خطة المراجعة" statusLabel="TARGET ≥ 70% PER PILLAR" statusColor={SCADA.emerald} sheetLabel="SHEET 04 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, alignItems: 'center', direction: 'rtl' }}>
        {RULES.map((item, idx) => {
          const p = spring({ frame: frame - (12 + idx * 25), fps, config: { damping: 16 } });
          return (
            <div key={item.r} style={{ opacity: p, padding: 28, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${item.c}` }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: item.c }}>{item.r}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: SCADA.text, marginTop: 12, lineHeight: 1.5 }}>{item.action}</div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
