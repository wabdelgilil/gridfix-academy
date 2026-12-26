import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01RiskVsIssue: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const impact = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const blink = interpolate((frame % 40) / 40, [0, 0.5, 1], [0.4, 1, 0.4]);

  return (
    <ExecutiveBoardFrame
      title="الخطر (مستقبل) مقابل المشكلة (تقع الآن!): توقف بوابة الدفع"
      statusLabel="RISK VS ISSUE"
      statusColor={PMP_THEME.crimson}
      sheetLabel="PMP 6.4 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={60} y1={365} x2={1140} y2={365} stroke="#334155" strokeWidth={4} />

          {/* Left: Future Risk */}
          <g opacity={enter}>
            <ellipse cx={260} cy={175} rx={125} ry={65} fill="#1E293B" stroke="#F59E0B" strokeWidth={2.5} strokeDasharray="8,6" />
            <text x={260} y={170} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              خطر (Risk) — احتمال مستقبلي
            </text>
            <text x={260} y={196} textAnchor="middle" fill="#CBD5E1" fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
              MAY HAPPEN LATER
            </text>
            <CartoonCharacter x={260} y={298} scale={0.92} role="pm" mood="focused" facing="right" holding="clipboard" />
          </g>

          {/* Transition Bolt */}
          <polygon points="520,175 565,175 545,210 585,210 520,265 540,220 505,220" fill={PMP_THEME.gold} opacity={impact} />

          {/* Right: Realized Issue NOW */}
          <g opacity={impact}>
            <rect x={680} y={115} width={220} height={95} rx={12} fill="#7F1D1D" stroke="#EF4444" strokeWidth={3} opacity={blink} />
            <text x={790} y={154} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              مشكلة (Issue) — تقع الآن!
            </text>
            <text x={790} y={184} textAnchor="middle" fill="#FCA5A5" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              PAYMENT DOWN: -$4,000/hr
            </text>

            <CartoonCharacter x={990} y={298} scale={0.95} role="dev" mood="worried" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={980} y={130} w={215} text="سُجّلت فوراً بمالك وموعد 4 ساعات!" color="#991B1B" bg="#FEE2E2" />
          </g>

          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            في الامتحان: الفرق بين Risk و Issue هو زمن الحدوث (لم يقع بعد vs وقع الآن)، لا درجة الخطورة!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
