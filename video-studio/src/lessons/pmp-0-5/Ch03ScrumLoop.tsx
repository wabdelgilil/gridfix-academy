import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch03ScrumLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(4, Math.floor(interpolate(frame, [15, 270], [0, 5], { extrapolateRight: 'clamp' })));
  const spin = (frame * 2.5) % 360;

  return (
    <ExecutiveBoardFrame
      title="إطار Scrum — كيف تقلّل الطقوس زمن انتظار المعلومة؟"
      statusLabel="SCRUM CYCLE"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 0.5 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Center Spinning Sprint Flywheel */}
          <g transform={`translate(600, 225) rotate(${spin})`}>
            <circle cx={0} cy={0} r={105} fill="none" stroke={PMP_THEME.emerald} strokeWidth={5} strokeDasharray="34,16" opacity={0.45} />
          </g>
          <text x={600} y={220} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
            2-WEEK SPRINT
          </text>
          <text x={600} y={244} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_ARABIC}>
            دورة تسليم سريعة
          </text>

          {/* 1. PRODUCT BACKLOG (LEFT) */}
          <g transform="translate(155, 225)" opacity={active === 0 ? 1 : 0.48}>
            <CartoonCharacter x={0} y={-20} scale={0.9} role="sponsor" mood="focused" facing="right" holding="clipboard" />
            <text x={0} y={76} textAnchor="middle" fill="#38BDF8" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
              1. Product Backlog
            </text>
            <text x={0} y={98} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontFamily={IBM_ARABIC}>
              ترتيب أولويات القيمة
            </text>
          </g>

          {/* 2. SPRINT PLANNING (TOP-LEFT) */}
          <g transform="translate(390, 105)" opacity={active === 1 ? 1 : 0.48}>
            <CartoonCharacter x={0} y={-10} scale={0.82} role="pm" mood="happy" facing="right" holding="tablet" />
            <text x={0} y={76} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
              2. Sprint Planning
            </text>
            <text x={0} y={98} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontFamily={IBM_ARABIC}>
              اختيار مهام السبرنت
            </text>
          </g>

          {/* 3. DAILY STANDUP (BOTTOM) */}
          <g transform="translate(600, 345)" opacity={active === 2 ? 1 : 0.48}>
            <CartoonCharacter x={-38} y={-22} scale={0.75} role="dev" mood="happy" facing="right" />
            <CartoonCharacter x={38} y={-22} scale={0.75} role="worker" mood="happy" facing="left" />
            <text x={0} y={62} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
              3. Daily Stand-up
            </text>
            <text x={0} y={84} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontFamily={IBM_ARABIC}>
              15 دقيقة لمزامنة العوائق
            </text>
          </g>

          {/* 4. SPRINT REVIEW (TOP-RIGHT) */}
          <g transform="translate(825, 105)" opacity={active === 3 ? 1 : 0.48}>
            <CartoonCharacter x={0} y={-10} scale={0.82} role="stakeholder" mood="happy" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={115} y={-40} w={135} text="ممتاز!" color="#064E3B" bg="#ECFDF5" tail="left" />
            <text x={0} y={76} textAnchor="middle" fill="#38BDF8" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
              4. Sprint Review
            </text>
            <text x={0} y={98} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontFamily={IBM_ARABIC}>
              عرض المنتج على العميل
            </text>
          </g>

          {/* 5. RETROSPECTIVE (RIGHT) */}
          <g transform="translate(1035, 225)" opacity={active === 4 ? 1 : 0.48}>
            <CartoonCharacter x={0} y={-20} scale={0.9} role="dev" mood="happy" facing="left" holding="wrench" />
            <text x={0} y={76} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
              5. Retrospective
            </text>
            <text x={0} y={98} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontFamily={IBM_ARABIC}>
              تحسين مستمر لطريقة العمل
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
