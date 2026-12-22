import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02PostClosureBenefits: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const draw = interpolate(frame, [20, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="متابعة المنافع بعد الإغلاق (Benefits Owner)"
      sectionTag="POST-CLOSURE VALUE"
      sheetLabel="PMP 1.2 // 02 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* Ground & Axes */}
          <line x1={80} y1={355} x2={1120} y2={355} stroke="#0F172A" strokeWidth={3} />
          <line x1={80} y1={60} x2={80} y2={355} stroke="#0F172A" strokeWidth={3} />

          {/* Closure Gate Line */}
          <line x1={470} y1={55} x2={470} y2={355} stroke="#D97706" strokeWidth={3.5} strokeDasharray="8,6" />
          <rect x={365} y={34} width={210} height={32} rx={16} fill="#FEF3C7" stroke="#D97706" strokeWidth={2} />
          <text x={470} y={55} textAnchor="middle" fill="#92400E" fontSize={15} fontWeight={900} fontFamily={IBM_ARABIC}>
            إغلاق المشروع (Closure)
          </text>

          {/* Left: PM & Worker Building the Asset */}
          <CartoonCharacter x={210} y={290} scale={0.95} role="worker" mood="focused" facing="right" holding="wrench" />
          <CartoonCharacter x={320} y={290} scale={0.95} role="pm" mood="happy" facing="right" holding="clipboard" />
          <text x={265} y={388} textAnchor="middle" fill="#0369A1" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            مرحلة بناء وتسليم المخرج
          </text>

          {/* Rising Benefits Curve continuing AFTER Closure */}
          <path
            d="M 80 348 Q 300 338, 470 275 T 1080 95"
            fill="none"
            stroke={PMP_THEME.emeraldDeep}
            strokeWidth={7}
            strokeDasharray="1150"
            strokeDashoffset={1150 * (1 - draw)}
          />

          {/* Right: Benefits Owner Harvesting Growing Value */}
          <CartoonCharacter x={830} y={290} scale={1.05} role="sponsor" mood="happy" facing="left" holding="tablet" />
          <CartoonSpeechBubble x={830} y={135} w={230} text="المنافع تنمو وتُقاس بعد التشغيل!" color="#064E3B" bg="#ECFDF5" />

          {/* Growing Golden Fruit Coins along Curve */}
          {draw > 0.45 && <circle cx={680} cy={195} r={14} fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={2} />}
          {draw > 0.7 && <circle cx={880} cy={140} r={18} fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={2} />}
          {draw > 0.9 && (
            <g transform="translate(1070, 95)">
              <circle cx={0} cy={0} r={24} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.gold} strokeWidth={3} />
              <text x={0} y={5} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
                ROI+
              </text>
            </g>
          )}

          <text x={600} y={432} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            إغلاق المشروع لا يعني نهاية خطة المنافع — القياس الفعلي يستمر بعد التشغيل!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
