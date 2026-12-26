import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03TwelvePrinciples: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="ترجمة المبادئ الـ 12: تسليم مبكر، تقليل الهدر، وتمكين الفريق" statusLabel="12 PRINCIPLES" statusColor={PMP_THEME.emerald} sheetLabel="PMP 10.1 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={165} y={295} bob={bob} scale={0.96} role="dev" mood="happy" facing="right" holding="tablet" />
          <g opacity={enter}>
            <rect x={315} y={105} width={815} height={200} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={722} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>EARLY DELIVERY • LESS WASTE • EMPOWERED TEAM</text>
            <text x={722} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              حلقات قصيرة من التخطيط والتنفيذ والمراجعة تقلل تكلفة التأخير
            </text>
            <text x={722} y={245} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              تحسين مستمر للعملية كل أسبوعين بدلاً من انتظار الإغلاق
            </text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            Agile ليست اجتماعات أكثر، بل تقليص زمن التعلّم من ملاحظات العميل
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
