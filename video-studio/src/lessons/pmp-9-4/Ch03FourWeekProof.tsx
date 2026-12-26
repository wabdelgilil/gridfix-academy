import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03FourWeekProof: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="مثال محسوب: التحقق خلال 4 أسابيع (10.1 ← 7.95 ساعة، تحسن 21.3%)" statusLabel="DATA VERIFICATION" statusColor={PMP_THEME.emerald} sheetLabel="PMP 9.4 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={175} y={295} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />
          <g opacity={enter}>
            <rect x={335} y={105} width={785} height={200} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={727} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>4-WEEK CHECK (AVOID FALSE POSITIVES)</text>
            <text x={727} y={198} textAnchor="middle" fill="#FCA5A5" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>BEFORE: 10.2h + 10.0h → AVG 10.10h</text>
            <text x={727} y={245} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>AFTER: 8.0h + 7.9h → AVG 7.95h (-21.3% ✓)</text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            جرّب على عينة صغيرة وقارن متوسط عدة قراءات قبل التعميم
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
