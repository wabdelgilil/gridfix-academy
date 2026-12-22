import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03EscalationFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pmEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const sponsorEnter = spring({ frame: frame - 20, fps, config: SPRING_CRISP });
  const walkProgress = interpolate(frame, [26, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dossierX = interpolate(walkProgress, [0, 1], [310, 745]);
  const dossierY = interpolate(walkProgress, [0, 1], [245, 175]);
  const stampPop = spring({ frame: frame - 115, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="بروتوكول التصعيد الاحترافي (Escalation)"
      statusLabel="IMPACT + OPTIONS"
      statusColor={PMP_THEME.goldBright}
      sheetLabel="PMP 1.5 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <path
            d="M 80 375 H 330 V 335 H 470 V 295 H 610 V 255 H 750 V 215 H 1120"
            fill="none"
            stroke="#334155"
            strokeWidth={6}
            strokeLinejoin="round"
          />

          {/* LEFT: PM FACING AUTHORITY LIMIT */}
          <g opacity={pmEnter}>
            <CartoonCharacter x={175} y={308} scale={1.08} role="pm" mood="focused" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={175} y={145} w={185} text="تجاوز الميزانية! لنُعِد البدائل" color="#92400E" bg="#FEF3C7" />
            <text x={175} y={405} textAnchor="middle" fill="#EF4444" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
              تجاوز صلاحية مدير المشروع
            </text>
          </g>

          {/* MOVING DOSSIER BRIEFCASE */}
          <g transform={`translate(${dossierX}, ${dossierY})`}>
            <rect x={-115} y={-64} width={230} height={116} rx={8} fill="#1E293B" stroke={PMP_THEME.gold} strokeWidth={3} />
            <path d="M -28 -64 V -76 H 28 V -64" fill="none" stroke={PMP_THEME.gold} strokeWidth={4} />
            <text x={0} y={-36} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
              ملف التصعيد الاحترافي
            </text>
            <text x={0} y={-10} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontFamily={IBM_ARABIC}>
              1. تحليل الأثر على التكلفة والوقت
            </text>
            <text x={0} y={14} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={14} fontWeight={700} fontFamily={IBM_ARABIC}>
              2. 3 بدائل + الخيار الموصى به ✓
            </text>
            <text x={0} y={38} textAnchor="middle" fill="#94A3B8" fontSize={11} fontFamily={IBM_MONO}>
              SOLUTION-ORIENTED ESCALATION
            </text>
          </g>

          {/* RIGHT: SPONSOR AT EXECUTIVE DESK */}
          <g opacity={sponsorEnter}>
            <CartoonCharacter x={990} y={148} scale={1.08} role="sponsor" mood="happy" facing="left" holding="key" />
            <g transform={`translate(930, 125) scale(${stampPop})`}>
              <rect x={-48} y={-16} width={96} height={32} rx={6} fill={PMP_THEME.emerald} />
              <text x={0} y={5} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
                APPROVED ✓
              </text>
            </g>
            <text x={990} y={248} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              الراعي / لجنة التوجيه
            </text>
          </g>

          <text x={600} y={445} textAnchor="middle" fill={PMP_THEME.gold} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            لا تصعّد مشكلة عارية أبداً — ارفعها دائماً مع تحليل الأثر والبدائل المقترحة!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
