import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02LessonAnatomy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="صياغة الدرس المستفاد الاحترافي: «إذا ظهر X فافعل Y»" statusLabel="ACTIONABLE FORMULA" statusColor={PMP_THEME.gold} sheetLabel="PMP 8.3 // 02 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={165} y={295} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={315} y={95} width={815} height={225} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={722} y={138} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>SITUATION + ROOT CAUSE + EFFECT + ACTION (IF X → DO Y)</text>
            <text x={722} y={190} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              من 33.3% (2/6 دروس نافعة) ← ارتفعت لـ 83.3% (5/6 قابلة للتطبيق)
            </text>
            <text x={722} y={240} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              منع تكرار تأخر العقود = وفر أسبوعين × 4,000$ = 8,000$!
            </text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            اربط كل درس بمعرف سبب جذري ليصبح قاعدة تطبيقية جاهزة للعمل غداً
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
