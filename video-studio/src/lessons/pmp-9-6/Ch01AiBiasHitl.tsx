import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01AiBiasHitl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame title="حوكمة الذكاء الاصطناعي (GenAI): فحص التحيز والإشراف البشري" statusLabel="ECO 2026 // AI GOVERNANCE" statusColor={PMP_THEME.gold} sheetLabel="PMP 9.6 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={180} y={298} scale={0.94} role="dev" mood="worried" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={180} y={132} w={235} text="نموذج AI متحيز ضد الموردين الصغار!" color="#991B1B" bg="#FEE2E2" />

            <rect x={375} y={95} width={450} height={200} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={600} y={135} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>4 GEN-AI GOVERNANCE GATES</text>
            <text x={600} y={175} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              1. مصدر البيانات (Provenance) • 2. تدقيق التحيز (Bias)
            </text>
            <text x={600} y={215} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              3. Human-in-the-Loop (3 عتبات) • 4. الخصوصية
            </text>
            <text x={600} y={258} textAnchor="middle" fill="#38BDF8" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              AI يقترح مسودة — الإنسان يملك القرار!
            </text>

            <CartoonCharacter x={1020} y={298} scale={0.96} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={1020} y={132} w={225} text="تدقيق + موافقة بشرية قبل الاعتماد!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            ممنوع إدخال بيانات عملاء في أداة AI قبل التحقق من الخصوصية والتعاقد وتدقيق التحيز
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
