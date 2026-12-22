import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03InitVsPlan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const act1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const stampSlam = spring({ frame: frame - 40, fps, config: SPRING_CRISP });
  const keyMove = interpolate(frame, [55, 115], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const act2 = spring({ frame: frame - 95, fps, config: SPRING_CRISP });
  const bp1 = spring({ frame: frame - 120, fps, config: SPRING_CRISP });
  const bp2 = spring({ frame: frame - 150, fps, config: SPRING_CRISP });
  const bp3 = spring({ frame: frame - 180, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="البدء (Initiating) مقابل التخطيط (Planning)"
      statusLabel="PREDICTIVE PHASES"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 1.3 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Studio Floor */}
          <rect x={40} y={376} width={1120} height={8} rx={4} fill="#1E293B" />

          {/* ================= ACT 1 (LEFT): SPONSOR AUTHORIZES PM ================= */}
          <g opacity={act1}>
            {/* Sponsor Character */}
            <CartoonCharacter x={125} y={310} scale={1.15} role="sponsor" mood="happy" facing="right" holding="key" />
            <CartoonSpeechBubble x={145} y={145} w={175} text="أفوّضك رسمياً!" color="#92400E" bg="#FEF3C7" />

            {/* Oak Charter Table */}
            <rect x={225} y={295} width={220} height={16} rx={4} fill="#92400E" />
            <rect x={245} y={311} width={14} height={65} fill="#78350F" />
            <rect x={410} y={311} width={14} height={65} fill="#78350F" />

            {/* Charter Scroll */}
            <rect x={255} y={195} width={160} height={100} rx={6} fill="#F7F5EF" stroke={PMP_THEME.gold} strokeWidth={3} />
            <line x1={275} y1={222} x2={395} y2={222} stroke="#0F172A" strokeWidth={4} />
            <line x1={275} y1={244} x2={375} y2={244} stroke="#64748B" strokeWidth={2.5} />
            <text x={335} y={180} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
              ميثاق المشروع (Charter)
            </text>

            {/* Slamming Golden Wax Seal */}
            <g transform={`translate(385, 268) scale(${1.5 - 0.5 * stampSlam})`} opacity={stampSlam}>
              <circle cx={0} cy={0} r={22} fill={PMP_THEME.gold} stroke="#FFFBEB" strokeWidth={2.5} />
              <text x={0} y={6} textAnchor="middle" fill="#78350F" fontSize={16} fontWeight={900}>
                ✓
              </text>
            </g>

            {/* Flying Golden Authority Key */}
            <g transform={`translate(${interpolate(keyMove, [0, 1], [195, 535])}, ${interpolate(keyMove, [0, 0.5, 1], [215, 145, 225])})`}>
              <circle cx={0} cy={0} r={12} fill="none" stroke={PMP_THEME.goldBright} strokeWidth={4} />
              <line x1={12} y1={0} x2={42} y2={0} stroke={PMP_THEME.goldBright} strokeWidth={4} />
              <line x1={30} y1={0} x2={30} y2={9} stroke={PMP_THEME.goldBright} strokeWidth={3} />
              <line x1={38} y1={0} x2={38} y2={9} stroke={PMP_THEME.goldBright} strokeWidth={3} />
            </g>

            <text x={285} y={428} textAnchor="middle" fill={PMP_THEME.gold} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              1. البدء: توقيع الميثاق وتفويض الصلاحية لمدير المشروع
            </text>
          </g>

          {/* ================= ACT 2 (RIGHT): PM LOCKING 3 BASELINES ================= */}
          <g opacity={act2}>
            <CartoonCharacter x={615} y={310} scale={1.15} role="pm" mood="focused" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={615} y={145} w={195} text="نثبت الخطوط الأساسية!" color="#064E3B" bg="#ECFDF5" />

            {/* Giant Drafting Board */}
            <g transform="translate(720, 95)">
              <rect x={0} y={0} width={410} height={240} rx={8} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
              <g opacity={bp1} transform="translate(26, 28)">
                <rect width={358} height={54} rx={6} fill="#1E293B" stroke={PMP_THEME.gold} strokeWidth={2} />
                <text x={179} y={33} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
                  خط أساس النطاق (Scope Baseline)
                </text>
              </g>
              <g opacity={bp2} transform="translate(26, 94)">
                <rect width={358} height={54} rx={6} fill="#0C4A6E" stroke="#38BDF8" strokeWidth={2} />
                <text x={179} y={33} textAnchor="middle" fill="#7DD3FC" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
                  خط أساس الجدول (Schedule Baseline)
                </text>
              </g>
              <g opacity={bp3} transform="translate(26, 160)">
                <rect width={358} height={54} rx={6} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={2} />
                <text x={179} y={33} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
                  خط أساس التكلفة (Cost Baseline)
                </text>
              </g>
              <line x1={60} y1={240} x2={35} y2={282} stroke="#475569" strokeWidth={6} />
              <line x1={350} y1={240} x2={375} y2={282} stroke="#475569" strokeWidth={6} />
            </g>

            <text x={900} y={428} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              2. التخطيط: رسم الخطة وتثبيت الخطوط الأساسية الثلاثة
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
