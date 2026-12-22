import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01ValueParadox: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 26, fps, config: SPRING_CRISP });
  const smokeRise = (frame * 1.4) % 45;
  const gearSpin = (frame * 3) % 360;

  return (
    <ExecutiveBoardFrame
      title="هل الأرخص تكلفة هو الأفضل دائماً؟ (التكلفة مقابل القيمة)"
      statusLabel="VALUE PARADOX"
      statusColor={PMP_THEME.goldBright}
      sheetLabel="PMP 1.2 // 01 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#334155" strokeWidth={4} />

          {/* ================= LEFT: CHEAP BUILD BREAKING DOWN IN OPERATIONS ================= */}
          <g opacity={leftEnter}>
            {/* Cheap Shaky Machine */}
            <rect x={165} y={235} width={160} height={140} rx={6} fill="#1E293B" stroke="#EF4444" strokeWidth={3} strokeDasharray="8,4" />
            <text x={245} y={285} textAnchor="middle" fill="#FCA5A5" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
              بناء رخيص (-$50k)
            </text>
            <text x={245} y={315} textAnchor="middle" fill="#EF4444" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>
              BREAKDOWN: -$200k
            </text>

            {/* Smoke Puffs Rising from Broken Machine */}
            <circle cx={215} cy={210 - smokeRise} r={16} fill="#64748B" opacity={0.65} />
            <circle cx={265} cy={195 - smokeRise * 0.8} r={20} fill="#475569" opacity={0.5} />

            {/* Worried Operator */}
            <CartoonCharacter x={420} y={308} scale={1.05} role="worker" mood="worried" facing="left" holding="wrench" />
            <CartoonSpeechBubble x={420} y={145} w={175} text="أعطال يومية وخسائر!" color="#DC2626" bg="#FEF2F2" />

            <text x={290} y={422} textAnchor="middle" fill="#EF4444" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              خيار A: توفير مؤقت ← خسائر صيانة وتوقف متكرر
            </text>
          </g>

          <line x1={595} y1={45} x2={595} y2={375} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* ================= RIGHT: VALUE-DRIVEN BUILD PRODUCING 3X RETURN ================= */}
          <g opacity={rightEnter}>
            {/* Solid Emerald Automated Machine */}
            <rect x={685} y={215} width={185} height={160} rx={8} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <g transform={`translate(777, 275) rotate(${gearSpin})`}>
              <circle cx={0} cy={0} r={26} fill="none" stroke={PMP_THEME.gold} strokeWidth={7} strokeDasharray="10,6" />
            </g>
            <text x={777} y={345} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>
              NET VALUE: 3X
            </text>

            {/* 3 Rising Golden Coin Stacks */}
            {[945, 995, 1045].map((cx, i) => (
              <g key={i} transform={`translate(${cx}, ${335 - i * 26})`}>
                <ellipse cx={0} cy={0} rx={18} ry={7} fill={PMP_THEME.gold} />
                <ellipse cx={0} cy={12} rx={18} ry={7} fill="#D97706" />
                <ellipse cx={0} cy={24} rx={18} ry={7} fill="#B45309" />
              </g>
            ))}

            <CartoonCharacter x={1105} y={308} scale={1.05} role="sponsor" mood="happy" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={985} y={135} w={180} text="عائد استثماري 3 أضعاف!" color="#064E3B" bg="#ECFDF5" />

            <text x={895} y={422} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              خيار B: استثمار موجّه بالقيمة ← جودة مستدامة وعائد 3x
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
