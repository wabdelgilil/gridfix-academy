import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01DecisionMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="الحوكمة (Governance): من يملك القرار؟ مصفوفة الصلاحيات"
      statusLabel="DECISION RIGHTS"
      statusColor={PMP_THEME.gold}
      sheetLabel="PMP 9.1 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={200} y={298} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={200} y={130} w={235} text="8 قرارات بصلاحيتي و4 للراعي!" color="#065F46" bg="#D1FAE5" />

            <rect x={410} y={100} width={380} height={190} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={600} y={142} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              AUTHORITY MATRIX (20 REQUESTS)
            </text>
            <text x={600} y={182} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              16 مساراً مباشراً + 4 تصعيد خلال يومين
            </text>
            <text x={600} y={222} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              ESCALATION COST: $1k vs $4k REWORK
            </text>

            <CartoonCharacter x={1000} y={298} scale={0.98} role="sponsor" mood="happy" facing="left" holding="key" />
            <CartoonSpeechBubble x={1000} y={130} w={225} text="تصعيد منظم بتحليل أثر!" color="#1E3A8A" bg="#DBEAFE" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            في بيئة الأعمال: لا تتجاوز الحوكمة بحجة السرعة؛ اسأل أولاً «من يملك القرار؟»
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
