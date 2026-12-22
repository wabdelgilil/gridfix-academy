import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03OutputVsOutcome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ribbonCut = spring({ frame: frame - 18, fps, config: SPRING_CRISP });
  const crowdWalk = interpolate(frame, [85, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="لماذا لا يكفي التسليم في الموعد؟ (Output مقابل Outcome)"
      statusLabel="VALUE CHECK"
      statusColor={PMP_THEME.goldBright}
      sheetLabel="PMP 0.1 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#334155" strokeWidth={4} />

          {/* ================= LEFT: OUTPUT ONLY (LOCKED EMPTY BUILDING) ================= */}
          <g>
            <rect x={165} y={105} width={250} height={270} fill="#1E293B" stroke="#94A3B8" strokeWidth={3} />
            <polygon points="150,105 290,62 430,105" fill="#334155" />
            <rect x={245} y={245} width={90} height={130} fill="#0F172A" stroke="#64748B" strokeWidth={2.5} />
            {/* Padlock */}
            <circle cx={290} cy={312} r={14} fill="#EF4444" />
            <path d="M 283 309 V 301 A 7 7 0 0 1 297 301 V 309" fill="none" stroke="#FCA5A5" strokeWidth={3} />

            <rect x={195} y={132} width={190} height={42} rx={4} fill="#10B981" opacity={ribbonCut} />
            <text x={290} y={159} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              DELIVERED ON TIME
            </text>

            {/* Disappointed Customer walking past */}
            <CartoonCharacter x={95} y={310} scale={0.95} role="stakeholder" mood="worried" facing="left" />
            <CartoonSpeechBubble x={115} y={145} w={175} text="لا يحل مشكلتنا!" color="#DC2626" bg="#FEF2F2" />

            <text x={290} y={422} textAnchor="middle" fill="#F87171" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              مخرج فقط (Output): 0 مستخدمين = 0 قيمة!
            </text>
          </g>

          <line x1={595} y1={45} x2={595} y2={375} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* ================= RIGHT: REAL OUTCOME (VALUE DELIVERED & HAPPY USERS) ================= */}
          <g>
            <rect x={780} y={105} width={250} height={270} fill="#064E3B" stroke="#10B981" strokeWidth={3} />
            <polygon points="765,105 905,62 1045,105" fill="#047857" />
            {/* Glowing Open Entrance */}
            <rect x={860} y={245} width={90} height={130} fill="#FDE68A" opacity={0.9} stroke={PMP_THEME.gold} strokeWidth={3} />

            <rect x={810} y={132} width={190} height={42} rx={4} fill={PMP_THEME.gold} />
            <text x={905} y={159} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              VALUE DELIVERED
            </text>

            {/* Happy Users walking in */}
            <CartoonCharacter
              x={interpolate(crowdWalk, [0, 1], [655, 845])}
              y={312}
              scale={0.85}
              role="stakeholder"
              mood="happy"
              facing="right"
              holding="tablet"
            />
            <CartoonCharacter
              x={interpolate(crowdWalk, [0, 1], [725, 895])}
              y={312}
              scale={0.85}
              role="dev"
              mood="happy"
              facing="right"
            />

            {/* Rising ROI Coin */}
            {crowdWalk > 0.3 && (
              <g transform={`translate(1095, ${240 - crowdWalk * 95})`}>
                <circle cx={0} cy={0} r={28} fill={PMP_THEME.gold} stroke="#FEF3C7" strokeWidth={3} />
                <text x={0} y={7} textAnchor="middle" fill="#0F172A" fontSize={20} fontWeight={900} fontFamily={IBM_MONO}>
                  $$$
                </text>
              </g>
            )}

            <text x={900} y={422} textAnchor="middle" fill="#34D399" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              نتيجة حقيقية (Outcome): تبنٍ فعلي + عائد استثماري!
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
