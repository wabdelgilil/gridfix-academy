import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04Commitment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 26, fps, config: SPRING_CRISP });
  const pushProgress = interpolate(frame, [32, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const boatX = interpolate(pushProgress, [0, 1], [670, 920]);
  const pct = Math.round(interpolate(pushProgress, [0, 1], [25, 96]));

  return (
    <PmpDossierSheet
      title="كيف تبني الالتزام الحقيقي (Commitment)؟"
      sectionTag="TEAM COMMITMENT"
      sheetLabel="PMP 2.1 // 04 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* ================= LEFT STORY: MANAGER PUSHING ALONE ("MY PLAN") ================= */}
          <g opacity={leftEnter}>
            <path d="M 40 375 L 540 245 V 375 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth={2} />
            <circle cx={340} cy={258} r={42} fill="#475569" stroke="#1E293B" strokeWidth={3} />
            <text x={340} y={262} textAnchor="middle" fill="#FFF" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC}>
              خطة المدير
            </text>

            <CartoonCharacter x={255} y={272} scale={0.85} role="pm" mood="worried" facing="right" shirtColor="#DC2626" />
            <CartoonCharacter x={90} y={310} scale={0.8} role="worker" mood="worried" facing="right" />
            <CartoonCharacter x={155} y={295} scale={0.8} role="dev" mood="worried" facing="right" />
            <CartoonSpeechBubble x={125} y={180} w={165} text="لم يستشرنا أحد!" color="#DC2626" bg="#FEF2F2" />

            <text x={280} y={422} textAnchor="middle" fill="#DC2626" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              خطة مفروضة من فوق ← الفريق متفرج والالتزام 25%
            </text>
          </g>

          <line x1={590} y1={40} x2={590} y2={420} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="8,6" />

          {/* ================= RIGHT STORY: ROWING TOGETHER ================= */}
          <g opacity={rightEnter}>
            <path d="M 630 350 Q 700 335, 770 350 T 910 350 T 1050 350 T 1160 350 V 385 H 630 Z" fill="#DBEAFE" stroke="#38BDF8" strokeWidth={2} />

            <g transform={`translate(${boatX}, 315)`}>
              {/* 4 Crew Characters inside Boat */}
              <CartoonCharacter x={-48} y={-20} scale={0.62} role="worker" mood="happy" facing="right" />
              <CartoonCharacter x={-4} y={-20} scale={0.62} role="dev" mood="happy" facing="right" />
              <CartoonCharacter x={40} y={-20} scale={0.62} role="pm" mood="happy" facing="right" />
              {/* Boat Hull */}
              <path d="M -95 0 H 115 L 90 36 H -70 Z" fill={PMP_THEME.emeraldDeep} stroke="#064E3B" strokeWidth={2.5} />
              <text x={10} y={23} textAnchor="middle" fill={PMP_THEME.gold} fontSize={13} fontWeight={800} fontFamily={IBM_ARABIC}>
                التزامنا جميعاً
              </text>
            </g>

            <rect x={755} y={76} width={270} height={54} rx={27} fill={PMP_THEME.emeraldDeep} />
            <text x={890} y={109} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={900} fontFamily={IBM_MONO}>
              COMMITMENT: {pct}%
            </text>

            <text x={895} y={422} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              إشراك الفريق في التقدير والقرار ← الكل يجدّف في نفس الاتجاه
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
