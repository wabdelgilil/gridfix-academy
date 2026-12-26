import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01WatermelonReport: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 42, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="تقرير الحالة الشفاف: وداعاً لتقارير «كل شيء تمام»"
      statusLabel="TRANSPARENT REPORTING"
      statusColor={PMP_THEME.gold}
      sheetLabel="PMP 7.2 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <line x1={595} y1={45} x2={595} y2={365} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* Left: Vague green report hiding SPI = 0.82 */}
          <g opacity={leftEnter}>
            <circle cx={295} cy={175} r={54} fill="#15803D" stroke="#EF4444" strokeWidth={6} />
            <circle cx={295} cy={175} r={34} fill="#DC2626" />
            <text x={295} y={181} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
              SPI 0.82
            </text>
            <CartoonCharacter x={200} y={298} scale={0.92} role="pm" mood="worried" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={385} y={120} w={215} text="تقرير عام: كله تمام!" color="#991B1B" bg="#FEE2E2" />
          </g>

          {/* Right: Transparent Forecast + Clear Ask ($7k Crashing) */}
          <g opacity={rightEnter}>
            <rect x={685} y={95} width={285} height={115} rx={12} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={827} y={128} textAnchor="middle" fill="#FCA5A5" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
              SPI 0.82 | CPI 0.95
            </text>
            <text x={827} y={156} textAnchor="middle" fill={PMP_THEME.gold} fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
              EAC $263,158 (VAC -$13k)
            </text>
            <text x={827} y={188} textAnchor="middle" fill="#A7F3D0" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              المطلوب: 7k$ للتسريع قبل البوابة
            </text>
            <CartoonCharacter x={1045} y={298} scale={0.96} role="sponsor" mood="happy" facing="left" holding="key" />
            <CartoonSpeechBubble x={1035} y={135} w={195} text="أرقام واضحة = قرار فوري!" color="#065F46" bg="#D1FAE5" />
          </g>

          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الشفافية في PMP: اعرض الانحراف بالأرقام (SPI / CPI / EAC) مع توصية محددة وتاريخ قرار
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
