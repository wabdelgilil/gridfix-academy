import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04ForceVsSmooth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 28, fps, config: SPRING_CRISP });
  const sirenPulse = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.22));
  const waveShift = (frame * 2.5) % 120;
  const leafGlow = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.85, 1]);

  return (
    <PmpDossierSheet
      title="الحسم (Force) والتهدئة (Smooth) — متى نستخدمهما؟"
      sectionTag="EMERGENCY & HARMONY"
      sheetLabel="PMP 2.3 // 04 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 32px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* LEFT: FORCE / DIRECT */}
          <g opacity={leftEnter}>
            <rect x={30} y={24} width={540} height={422} rx={10} fill="#FEF2F2" stroke="#DC2626" strokeWidth={2.5} />
            <rect x={30} y={24} width={540} height={44} rx={10} fill="#DC2626" />
            <text x={300} y={53} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              الحسم والإلزام (Force / Direct)
            </text>

            {/* Safety Siren Beacon + Hardhat Shield */}
            <g transform="translate(300, 185)">
              {/* Beacon Rays */}
              <circle cx={0} cy={-15} r={54} fill="none" stroke="#DC2626" strokeWidth={2.5} opacity={sirenPulse * 0.5} strokeDasharray="8,6" />
              <circle cx={0} cy={-15} r={74} fill="none" stroke="#DC2626" strokeWidth={1.5} opacity={sirenPulse * 0.35} />
              {/* Siren Dome */}
              <path d="M -30 16 L -22 -30 C -20 -46, 20 -46, 22 -30 L 30 16 Z" fill="#DC2626" stroke="#991B1B" strokeWidth={2} />
              {/* Base */}
              <rect x={-38} y={16} width={76} height={14} rx={4} fill="#7F1D1D" />
              {/* Lightning Bolt inside */}
              <polygon points="4,-28 -10,-6 2,-6 -4,10 12,-12 0,-12" fill="#FEF08A" />
            </g>

            {/* Decision Badge */}
            <rect x={160} y={272} width={280} height={32} rx={16} fill="#FEE2E2" stroke="#DC2626" strokeWidth={1.5} />
            <text x={300} y={293} textAnchor="middle" fill="#991B1B" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              WIN - LOSE // IMMEDIATE ACTION
            </text>

            {/* Explanation Box */}
            <rect x={60} y={326} width={480} height={94} rx={8} fill="#FFFFFF" stroke="#FCA5A5" strokeWidth={1.5} />
            <text x={300} y={358} textAnchor="middle" fill={PMP_THEME.ink} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              طوارئ السلامة المهنية أو أزمة فورية لا تحتمل النقاش
            </text>
            <text x={300} y={390} textAnchor="middle" fill="#991B1B" fontSize={15} fontWeight={600} fontFamily={IBM_ARABIC}>
              قرار سريع من طرف واحد لحماية الأرواح أو الأصول الحرجة
            </text>
          </g>

          {/* RIGHT: SMOOTH / ACCOMMODATE */}
          <g opacity={rightEnter}>
            <rect x={630} y={24} width={540} height={422} rx={10} fill="#FFFBEB" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <rect x={630} y={24} width={540} height={44} rx={10} fill={PMP_THEME.gold} />
            <text x={900} y={53} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              التهدئة والانسجام (Smooth / Accommodate)
            </text>

            {/* Calm Waves + Olive Branch Crest */}
            <g transform="translate(900, 185)" opacity={leafGlow}>
              <circle cx={0} cy={-10} r={58} fill="#FEF3C7" stroke={PMP_THEME.gold} strokeWidth={2} />
              {/* Calm Sine Wave */}
              <path
                d={`M -48 12 Q ${-24 + waveShift * 0.1} 0, 0 12 T 48 12`}
                fill="none"
                stroke={PMP_THEME.emeraldDeep}
                strokeWidth={3}
                strokeLinecap="round"
              />
              {/* Stylized Olive Branch Stem & Leaves */}
              <path d="M -26 2 Q 0 -30, 28 -26" fill="none" stroke={PMP_THEME.emeraldDeep} strokeWidth={3} strokeLinecap="round" />
              <ellipse cx={-10} cy={-14} rx={9} ry={5} transform="rotate(-35 -10 -14)" fill={PMP_THEME.emerald} />
              <ellipse cx={8} cy={-26} rx={9} ry={5} transform="rotate(-20 8 -26)" fill={PMP_THEME.emerald} />
              <ellipse cx={12} cy={-10} rx={9} ry={5} transform="rotate(25 12 -10)" fill={PMP_THEME.emerald} />
            </g>

            {/* Decision Badge */}
            <rect x={760} y={272} width={280} height={32} rx={16} fill="#FEF3C7" stroke={PMP_THEME.gold} strokeWidth={1.5} />
            <text x={900} y={293} textAnchor="middle" fill="#92400E" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              LOSE - WIN // DE-ESCALATION
            </text>

            {/* Explanation Box */}
            <rect x={660} y={326} width={480} height={94} rx={8} fill="#FFFFFF" stroke="#FCD34D" strokeWidth={1.5} />
            <text x={900} y={358} textAnchor="middle" fill={PMP_THEME.ink} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              خلاف ثانوي بسيط والحفاظ على العلاقة أهم من المكسب
            </text>
            <text x={900} y={390} textAnchor="middle" fill="#92400E" fontSize={15} fontWeight={600} fontFamily={IBM_ARABIC}>
              التركيز على نقاط الاتفاق وتأجيل التفاصيل غير الجوهرية
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
