import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ThreeHitlThresholds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="قاعدة الثلاث عتبات للإشراف البشري (Human-in-the-Loop)" statusLabel="HITL THRESHOLDS" statusColor={PMP_THEME.gold} sheetLabel="PMP 9.6 // 02 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={150} y={295} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={285} y={120} width={260} height={175} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <text x={415} y={162} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>1. LOW IMPACT</text>
            <text x={415} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>مراجعة عينة عشوائية</text>

            <rect x={575} y={120} width={260} height={175} rx={12} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={705} y={162} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>2. MEDIUM IMPACT</text>
            <text x={705} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>توقيع ومراجعة مالك</text>

            <rect x={865} y={120} width={260} height={175} rx={12} fill="#7F1D1D" stroke="#EF4444" strokeWidth={3} />
            <text x={995} y={162} textAnchor="middle" fill="#FCA5A5" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>3. HIGH (SAFETY/VENDOR)</text>
            <text x={995} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>موافقة بشرية قبل التنفيذ!</text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الذكاء الاصطناعي التوليدي ينتج مسودات وتوقعات، لكنه لا يملك صلاحية القرار
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
