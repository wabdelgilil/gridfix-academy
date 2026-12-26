import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01BlameVsActionable: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const left = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const right = spring({ frame: frame - 42, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="الدروس المستفادة: من اللوم العام إلى قاعدة تمنع خسارة 8,000$"
      statusLabel="ACTIONABLE LESSONS"
      statusColor={PMP_THEME.gold}
      sheetLabel="PMP 8.3 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <line x1={595} y1={45} x2={595} y2={365} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* Left: Generic Blame */}
          <g opacity={left}>
            <text x={295} y={48} textAnchor="middle" fill="#FCA5A5" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              رأي عام غير مفيد (33.3% فقط قابل للتطبيق)
            </text>
            <CartoonCharacter x={295} y={298} scale={0.94} role="worker" mood="angry" facing="right" holding="none" />
            <CartoonSpeechBubble x={295} y={132} w={235} text="المورد هو السبب في التأخير!" color="#991B1B" bg="#FEE2E2" />
          </g>

          {/* Right: Actionable If X -> Do Y */}
          <g opacity={right}>
            <text x={900} y={48} textAnchor="middle" fill="#A7F3D0" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              درس تطبيقي (83.3%): وفر أسبوعين = 8,000$
            </text>
            <CartoonCharacter x={755} y={298} scale={0.94} role="pm" mood="happy" facing="right" holding="clipboard" />
            <rect x={875} y={115} width={255} height={150} rx={12} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={1002} y={155} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>
              IF X → DO Y RULE
            </text>
            <text x={1002} y={195} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              أضف شرط تاريخ التسليم
            </text>
            <text x={1002} y={228} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              في بوابة التعاقد القادمة!
            </text>
          </g>

          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الدرس الجيد يصف: الموقف + السبب الجذري + الأثر + الإجراء القابل للتطبيق
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
