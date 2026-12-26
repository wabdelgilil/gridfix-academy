import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01DelegationStandup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beforeEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const afterEnter = spring({ frame: frame - 48, fps, config: SPRING_CRISP });
  const barDrop = interpolate(afterEnter, [0, 1], [150, 75]);

  return (
    <ExecutiveBoardFrame
      title="تنفيذ العمل: التفويض والـ Stand-up بدل إضاعة 15 ساعة أسبوعياً"
      statusLabel="EMPOWERMENT & DELEGATION"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 7.1 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <line x1={595} y1={45} x2={595} y2={365} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* Left: Bottleneck at PM desk (15 hrs/wk) */}
          <g opacity={beforeEnter}>
            <text x={295} y={48} textAnchor="middle" fill="#FCA5A5" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              قبل التفويض: طابور موافقات (15 ساعة/أسبوع)
            </text>
            <CartoonCharacter x={145} y={298} scale={0.86} role="dev" mood="worried" facing="right" holding="clipboard" />
            <CartoonCharacter x={255} y={298} scale={0.86} role="worker" mood="worried" facing="right" holding="wrench" />
            <CartoonCharacter x={435} y={298} scale={0.94} role="pm" mood="angry" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={410} y={132} w={215} text="كل قرار صغير ينتظرني!" color="#991B1B" bg="#FEE2E2" />
          </g>

          {/* Right: Empowered Stand-up (7.5 hrs/wk, 9 decisions) */}
          <g opacity={afterEnter}>
            <text x={900} y={48} textAnchor="middle" fill="#A7F3D0" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              بعد حدود التفويض: توفير 7.5 ساعة + 9 قرارات موثقة
            </text>
            <CartoonCharacter x={760} y={298} scale={0.88} role="dev" mood="happy" facing="right" holding="tablet" />
            <CartoonCharacter x={875} y={298} scale={0.88} role="pm" mood="happy" facing="left" holding="clipboard" />
            {/* Time Drop Meter */}
            <rect x={1000} y={330 - barDrop} width={86} height={barDrop} rx={8} fill={PMP_THEME.emerald} />
            <text x={1043} y={318 - barDrop} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              7.5h
            </text>
            <CartoonSpeechBubble x={815} y={132} w={235} text="نحل اليومي بالـ Stand-up!" color="#065F46" bg="#D1FAE5" />
          </g>

          <text x={600} y={425} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            حدّد سقف التفويض في ميثاق الفريق: الفريق يحل اليومي ويصعّد فقط ما يمس النطاق أو الميزانية
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
