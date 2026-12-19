import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const THREAD = [
  '1. الهدف الأعلى للشركة (Business Strategy)',
  '2. خطة إدارة الأصول الاستراتيجية (SAMP — ISO 55000)',
  '3. خطط إدارة الأصول (Asset Management Plans)',
  '4. مهام الصيانة اليومية في الميدان (PM / PdM)',
];

export const Ch02SampGoldenThread: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame unitCode="SAMP // THE GOLDEN THREAD" title="خطة إدارة الأصول الاستراتيجية (SAMP) والخيط الذهبي" statusLabel="ISO 55000 ALIGNMENT" statusColor={SCADA.emerald} sheetLabel="SHEET 02 / 05">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18, direction: 'rtl' }}>
        {THREAD.map((t, idx) => {
          const p = spring({ frame: frame - (12 + idx * 25), fps, config: { damping: 16 } });
          return (
            <div key={t} style={{ opacity: p, padding: '20px 26px', borderRadius: 12, backgroundColor: SCADA.panel, borderRight: `6px solid ${SCADA.emerald}`, fontSize: 25, fontWeight: 900, color: SCADA.text }}>
              {t}
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
