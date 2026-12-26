import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03ActivityVsOutcome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="مؤشرات النشاط الفارغة مقابل مؤشرات النتيجة الحقيقية" statusLabel="OUTCOME METRICS" statusColor={PMP_THEME.emerald} sheetLabel="PMP 7.4 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={165} y={295} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={315} y={105} width={380} height={195} rx={14} fill="#0F172A" stroke="#EF4444" strokeWidth={2.5} />
            <text x={505} y={148} textAnchor="middle" fill="#FCA5A5" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>ACTIVITY METRIC (WEAK)</text>
            <text x={505} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>عدد الاجتماعات: 5 ← 7 اجتماعات!</text>
            <text x={505} y={242} textAnchor="middle" fill="#94A3B8" fontSize={14} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>لا يثبت أن المشروع يتقدم</text>

            <rect x={735} y={105} width={395} height={195} rx={14} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={932} y={148} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>OUTCOME KPI (STRONG)</text>
            <text x={932} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>زمن دورة القرار: 10 ← 7 أيام ✓</text>
            <text x={932} y={242} textAnchor="middle" fill="#D1FAE5" fontSize={14} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>مرتبط مباشرة بسرعة الإنجاز</text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            كل KPI احترافي له: تعريف واحد + خط أساس + هدف + مالك + عتبة قرار
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
