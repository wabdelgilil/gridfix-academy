import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01HookParadox: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ribbon = spring({ frame: frame - 85, fps, config: SPRING_CRISP });
  const bedMove = interpolate(frame, [315, 440], [720, 622], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bedBlocked = frame >= 435;
  const stamp = spring({ frame: frame - 545, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="لغز الإدارة: مستشفى اكتمل 100% في موعده... لماذا فشل؟"
      statusLabel="PARADOX HOOK"
      statusColor={stamp > 0.3 ? PMP_THEME.crimson : PMP_THEME.emerald}
      sheetLabel="PMP 1.1 // 01 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <rect x={40} y={375} width={1120} height={12} rx={4} fill="#1E293B" />

          {/* LEFT: PM HOLDING 100% ON-TIME / ON-BUDGET REPORT */}
          <CartoonCharacter x={145} y={310} scale={1.08} role="pm" mood={stamp > 0.3 ? 'worried' : 'happy'} facing="right" holding="clipboard" />
          <g opacity={ribbon} transform="translate(155, 130)">
            <rect x={-105} y={-28} width={210} height={60} rx={8} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={0} y={-2} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
              ✓ الجدول 100%
            </text>
            <text x={0} y={20} textAnchor="middle" fill="#ECFDF5" fontSize={15} fontFamily={IBM_ARABIC}>
              ✓ الميزانية 100%
            </text>
          </g>

          {/* CENTER: HOSPITAL BUILDING WITH NARROW HALLWAY DOOR */}
          <g transform="translate(495, 0)">
            <rect x={-130} y={105} width={260} height={270} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
            <polygon points="-145,105 0,48 145,105" fill="#0284C7" />
            {/* Hospital Red Cross Emblem */}
            <rect x={-8} y={66} width={16} height={32} fill="#EF4444" />
            <rect x={-16} y={74} width={32} height={16} fill="#EF4444" />
            {/* Windows */}
            {[-95, -35, 25, 75].map((wx) => (
              <rect key={wx} x={wx} y={135} width={24} height={32} fill="#7DD3FC" rx={2} />
            ))}
            {/* TOO NARROW DOOR (1.0m!) */}
            <rect x={-18} y={270} width={36} height={105} fill="#0B1320" stroke="#EF4444" strokeWidth={3} />
            <text x={0} y={258} textAnchor="middle" fill="#FCA5A5" fontSize={13} fontWeight={900} fontFamily={IBM_ARABIC}>
              باب ضيق!
            </text>
          </g>

          {/* RIGHT: DOCTOR PUSHING EMERGENCY BED THAT CANNOT FIT THROUGH NARROW DOOR */}
          {frame >= 300 && (
            <g>
              {/* Emergency Hospital Bed on Wheels */}
              <g transform={`translate(${bedMove}, 312)`}>
                <rect x={0} y={14} width={115} height={16} rx={4} fill="#E2E8F0" stroke="#38BDF8" strokeWidth={2} />
                <rect x={8} y={2} width={28} height={12} rx={3} fill="#FFFFFF" />
                <line x1={8} y1={30} x2={8} y2={54} stroke="#94A3B8" strokeWidth={4} />
                <line x1={105} y1={30} x2={105} y2={54} stroke="#94A3B8" strokeWidth={4} />
                <circle cx={8} cy={58} r={6} fill="#475569" />
                <circle cx={105} cy={58} r={6} fill="#475569" />
                <text x={58} y={-8} textAnchor="middle" fill="#38BDF8" fontSize={12} fontWeight={800} fontFamily={IBM_ARABIC}>
                  سرير طوارئ
                </text>
              </g>

              {/* Bump Warning Spark when bed hits narrow door */}
              {bedBlocked && (
                <g transform="translate(615, 315)">
                  <polygon points="0,-24 8,-8 24,-10 12,4 22,18 4,10 -6,24 -10,6 -24,2 -10,-8" fill="#EF4444" />
                </g>
              )}

              <CartoonCharacter x={810} y={310} scale={1.02} role="stakeholder" mood="angry" facing="left" shirtColor="#FFFFFF" />
              <CartoonSpeechBubble x={815} y={150} w={215} text="سرير الطوارئ لا يدخل!" color="#DC2626" bg="#FEF2F2" />
            </g>
          )}

          {/* SLAMMING RED STAMP AT 18.2s */}
          {stamp > 0.05 && (
            <g opacity={stamp} transform={`translate(990, 95) scale(${1.2 - 0.2 * stamp}) rotate(-6)`}>
              <rect x={-125} y={-32} width={250} height={64} rx={8} fill="rgba(239,68,68,0.2)" stroke="#EF4444" strokeWidth={4} />
              <text x={0} y={9} textAnchor="middle" fill="#EF4444" fontSize={23} fontWeight={900} fontFamily={IBM_ARABIC}>
                فاشل إدارياً 100%!
              </text>
            </g>
          )}

          <text x={600} y={432} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            المشروع مش مجرد قائمة مهام بتتقفل — النجاح يُقاس باستخدام الناس للمخرج!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
