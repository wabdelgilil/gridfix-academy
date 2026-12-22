import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02Tailoring: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftScene = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightScene = spring({ frame: frame - 26, fps, config: SPRING_CRISP });

  const snipAngle = Math.sin(frame * 0.25) * 16;
  const scissorX = interpolate(frame, [30, 80], [725, 865], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const scissorY = interpolate(frame, [30, 80], [210, 260], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const scrapY = interpolate((frame - 35) % 80, [0, 80], [0, 75], { extrapolateLeft: 'clamp' });
  const scrapOpacity = interpolate((frame - 35) % 80, [0, 60, 80], [1, 0.7, 0], { extrapolateLeft: 'clamp' });

  return (
    <PmpDossierSheet
      title="التكييف (Tailoring) — تفصيل المنهجية على مقاس المشروع"
      sectionTag="TAILORING // PMBOK 8"
      sheetLabel="PMP 1.4 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Workshop Floor Line */}
          <line x1={40} y1={392} x2={1160} y2={392} stroke="#CBD5E1" strokeWidth={3} />

          {/* ================= LEFT STORY: ONE-SIZE-FITS-ALL OVERBURDENED PROJECT ================= */}
          <g opacity={leftScene}>
            <line x1={120} y1={66} x2={440} y2={66} stroke="#475569" strokeWidth={5} strokeLinecap="round" />
            <path d="M 280 66 V 86" stroke="#475569" strokeWidth={4} />
            <path d="M 210 105 L 280 86 L 350 105" fill="none" stroke="#92400E" strokeWidth={5} strokeLinecap="round" />

            {/* Giant Oversized Coat */}
            <path
              d="M 165 112 L 225 96 L 280 122 L 335 96 L 395 112 L 430 240 L 375 255 L 365 190 L 365 345 H 195 V 190 L 185 255 L 130 240 Z"
              fill="#1E293B"
              stroke={PMP_THEME.gold}
              strokeWidth={3}
            />
            <rect x={210} y={248} width={45} height={52} rx={3} fill="#334155" stroke="#94A3B8" strokeWidth={1.5} />
            <rect x={305} y={248} width={45} height={52} rx={3} fill="#334155" stroke="#94A3B8" strokeWidth={1.5} />
            <text x={280} y={168} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
              قالب ضخم موحّد
            </text>
            <text x={280} y={194} textAnchor="middle" fill="#CBD5E1" fontSize={13} fontFamily={IBM_MONO}>
              1000 PAGES // RIGID
            </text>

            {/* Worried small project character inside */}
            <circle cx={280} cy={82} r={19} fill="#FDE68A" stroke="#78350F" strokeWidth={2} />
            <circle cx={274} cy={80} r={2.3} fill="#0F172A" />
            <circle cx={286} cy={80} r={2.3} fill="#0F172A" />
            <path d="M 274 90 Q 280 86, 286 90" fill="none" stroke="#991B1B" strokeWidth={2} strokeLinecap="round" />
            <CartoonSpeechBubble x={400} y={55} w={155} text="قالب ثقيل يعيقنا!" color="#DC2626" bg="#FEF2F2" tail="left" />

            <text x={280} y={425} textAnchor="middle" fill="#DC2626" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              مقاس واحد لا يناسب كل المشاريع ← بطء وبيروقراطية
            </text>
          </g>

          {/* ================= TRANSITION ARROW ================= */}
          <g opacity={rightScene}>
            <path d="M 480 220 H 555" stroke={PMP_THEME.emeraldDeep} strokeWidth={4} strokeDasharray="8,5" />
            <polygon points="555,210 575,220 555,230" fill={PMP_THEME.emeraldDeep} />
          </g>

          {/* ================= RIGHT STORY: TAILOR SHOP CUSTOM FIT ================= */}
          <g opacity={rightScene}>
            {/* Tailor PM Character with measuring tape */}
            <CartoonCharacter x={690} y={322} scale={1.15} role="pm" mood="happy" facing="right" />
            {/* Measuring tape around tailor's neck */}
            <path d="M 676 290 Q 690 328, 704 290" fill="none" stroke={PMP_THEME.gold} strokeWidth={5} />
            <CartoonSpeechBubble x={690} y={185} w={180} text="نفصّلها على مقاسك!" color="#064E3B" bg="#ECFDF5" />

            {/* Happy Project Character wearing Sleek Tailored Suit */}
            <CartoonCharacter
              x={965}
              y={322}
              scale={1.2}
              role="dev"
              mood="happy"
              facing="left"
              shirtColor={PMP_THEME.emerald}
              holding="tablet"
            />
            <rect x={895} y={195} width={140} height={26} rx={13} fill={PMP_THEME.emeraldDeep} />
            <text x={965} y={213} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight={800} fontFamily={IBM_MONO}>
              CUSTOM FIT // AGILE
            </text>

            {/* Animated Cutting Scissors */}
            <g transform={`translate(${scissorX}, ${scissorY})`}>
              <g transform={`rotate(${snipAngle})`}>
                <path d="M 0 0 L 42 -12 L 46 -4 L 8 6 Z" fill="#94A3B8" stroke="#334155" strokeWidth={1.5} />
                <circle cx={-12} cy={-8} r={9} fill="none" stroke="#DC2626" strokeWidth={4} />
              </g>
              <g transform={`rotate(${-snipAngle})`}>
                <path d="M 0 0 L 42 12 L 46 4 L 8 -6 Z" fill="#CBD5E1" stroke="#334155" strokeWidth={1.5} />
                <circle cx={-12} cy={8} r={9} fill="none" stroke="#DC2626" strokeWidth={4} />
              </g>
              <circle cx={2} cy={0} r={3.5} fill={PMP_THEME.gold} />
            </g>

            {frame > 35 && (
              <g transform={`translate(845, ${295 + scrapY})`} opacity={scrapOpacity}>
                <rect x={-16} y={0} width={22} height={14} rx={2} fill="#E2E8F0" stroke="#94A3B8" transform="rotate(18)" />
                <rect x={16} y={10} width={18} height={12} rx={2} fill="#CBD5E1" stroke="#64748B" transform="rotate(-24)" />
              </g>
            )}

            <text x={880} y={425} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              قص الزوائد وتفصيل المنهجية على حجم المشروع ومخاطره
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
