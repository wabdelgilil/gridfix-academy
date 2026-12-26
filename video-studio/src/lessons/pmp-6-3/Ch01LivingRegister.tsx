import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01LivingRegister: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const triggerRise = spring({ frame: frame - 45, fps, config: SPRING_CRISP });
  const needleAngle = interpolate(triggerRise, [0, 1], [-45, 52]);

  return (
    <ExecutiveBoardFrame
      title="سجل المخاطر الحي (Risk Register): المالك والمحفّز"
      statusLabel="LIVING REGISTER"
      statusColor={PMP_THEME.gold}
      sheetLabel="PMP 6.3 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={60} y1={365} x2={1140} y2={365} stroke="#334155" strokeWidth={4} />

          {/* Risk Dial / Trigger Gauge */}
          <g transform="translate(600, 215)" opacity={enter}>
            <path d="M -120 0 A 120 120 0 0 1 120 0" fill="none" stroke="#334155" strokeWidth={24} strokeLinecap="round" />
            <path d="M -120 0 A 120 120 0 0 1 -10 -119" fill="none" stroke={PMP_THEME.emerald} strokeWidth={24} strokeLinecap="round" />
            <path d="M 35 -114 A 120 120 0 0 1 120 0" fill="none" stroke="#DC2626" strokeWidth={24} strokeLinecap="round" />
            <g transform={`rotate(${needleAngle})`}>
              <line x1={0} y1={0} x2={0} y2={-95} stroke={PMP_THEME.gold} strokeWidth={6} strokeLinecap="round" />
              <circle cx={0} cy={0} r={12} fill={PMP_THEME.gold} />
            </g>
            <text x={0} y={42} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              PROBABILITY: 3 → 5 (TRIGGER!)
            </text>
          </g>

          {/* Risk Owner */}
          <g opacity={enter}>
            <CartoonCharacter x={250} y={298} scale={0.98} role="pm" mood="focused" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={250} y={135} w={235} text="ارتفع الاحتمال لـ 5! نفّذ الخطة فوراً!" color="#991B1B" bg="#FEE2E2" />
          </g>

          {/* Execution Engineer */}
          <g opacity={triggerRise}>
            <CartoonCharacter x={950} y={298} scale={0.98} role="worker" mood="happy" facing="left" holding="wrench" />
            <CartoonSpeechBubble x={950} y={135} w={235} text="استجابة التسريع بدأت فوراً!" color="#065F46" bg="#D1FAE5" />
          </g>

          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            سجل المخاطر يُحدَّث في كل مراجعة؛ وعند انطلاق المحفّز (Trigger) يتحرك المالك فوراً
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
