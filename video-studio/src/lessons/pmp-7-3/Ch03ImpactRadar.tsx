import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03ImpactRadar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  const axes = ['النطاق', 'الجدول (+10d)', 'التكلفة (+12k$)', 'الجودة', 'المخاطر (+3k$)'];
  return (
    <ExecutiveBoardFrame title="تحليل الأثر الشامل قبل قرار لجنة التغيير (15,000$ مقابل 9,000$ متبقية)" statusLabel="5-AXIS IMPACT" statusColor={PMP_THEME.gold} sheetLabel="PMP 7.3 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={165} y={295} bob={bob} scale={0.96} role="pm" mood="focused" facing="right" holding="tablet" />
          <g opacity={enter}>
            <rect x={315} y={85} width={820} height={240} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={725} y={128} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>INTEGRATED IMPACT ANALYSIS</text>
            {axes.map((a, i) => (
              <g key={a} transform={`translate(${345 + i * 156}, 160)`}>
                <rect x={0} y={0} width={140} height={95} rx={10} fill="#1E293B" stroke="#38BDF8" strokeWidth={2} />
                <text x={70} y={54} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>{a}</text>
              </g>
            ))}
            <text x={725} y={296} textAnchor="middle" fill="#FCA5A5" fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              الأثر الإجمالي 15,000$ يتجاوز المتبقي 9,000$ ← قرار اللجنة: تأجيل للإصدار 2
            </text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            تحليل الأثر لا يكتفي بالتكلفة الظاهرة؛ احسب المخاطر والجدول والجودة معاً
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
