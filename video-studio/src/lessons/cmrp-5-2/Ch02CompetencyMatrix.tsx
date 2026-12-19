import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const LEVELS = [
  { lv: 'L1', title: 'مبتدئ (Novice)', desc: 'لا يعمل بمفرده أبداً ويحتاج مرافقة دائمة', color: SCADA.red },
  { lv: 'L2', title: 'تحت الإشراف (Supervised)', desc: 'ينفذ الخطوات الأساسية بتوجيه فني أقدم', color: SCADA.amber },
  { lv: 'L3', title: 'مستقل ومتمكن (Competent)', desc: 'الهدف التشغيلي — جودة من أول مرة حسب SOP', color: SCADA.emerald },
  { lv: 'L4', title: 'خبير ومدرب (Coach)', desc: 'مرجع استشاري ويدرب على رأس العمل (OJT)', color: '#38BDF8' },
];

export const Ch02CompetencyMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame unitCode="COMPETENCY MATRIX // L1–L4" title="مصفوفة الجدارات ومنع وفيات الرضع" statusLabel="TARGET = LEVEL 3+" statusColor={SCADA.emerald} sheetLabel="SHEET 02 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, alignItems: 'center', direction: 'rtl' }}>
        {LEVELS.map((l, idx) => {
          const p = spring({ frame: frame - (12 + idx * 25), fps, config: { damping: 16 } });
          return (
            <div key={l.lv} style={{ opacity: p, padding: 24, borderRadius: 14, backgroundColor: SCADA.panel, border: `2px solid ${l.color}`, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontFamily: 'monospace', fontSize: 34, fontWeight: 900, color: l.color }}>{l.lv}</div>
              <div style={{ fontSize: 23, fontWeight: 900, color: SCADA.text }}>{l.title}</div>
              <div style={{ fontSize: 19, color: SCADA.muted, lineHeight: 1.55 }}>{l.desc}</div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
