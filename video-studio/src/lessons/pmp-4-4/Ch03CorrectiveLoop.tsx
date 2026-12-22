import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03CorrectiveLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Moving CR Document travels smoothly around the 4 stations:
  // 1 (160, 145) -> 2 (500, 145) -> 3 CCB Gate (920, 145) -> 4 Baseline Update (540, 315)
  const docX = interpolate(frame, [15, 95, 175, 255], [190, 520, 880, 540], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const docY = interpolate(frame, [15, 175, 255], [150, 150, 310], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const isApproved = frame >= 170;
  const stampPop = spring({ frame: frame - 170, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="حلقة الرقابة والتحكم المغلقة (Integrated Change Control)"
      statusLabel="CONTROL LOOP"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 4.4 // 03 / 04"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Clean Outer Track Behind Stations (never cuts across text) */}
          <path
            d="M 190 150 H 880 Q 1000 150, 1000 230 Q 1000 310, 880 310 H 230 Q 130 310, 130 230 Q 130 150, 190 150"
            fill="none"
            stroke="#1E293B"
            strokeWidth={14}
          />
          <path
            d="M 190 150 H 880 Q 1000 150, 1000 230 Q 1000 310, 880 310 H 230 Q 130 310, 130 230 Q 130 150, 190 150"
            fill="none"
            stroke={PMP_THEME.emerald}
            strokeWidth={3}
            strokeDasharray="10,8"
          />

          {/* STATION 1 (LEFT): DETECT VARIANCE */}
          <g transform="translate(190, 90)">
            <CartoonCharacter x={-65} y={12} scale={0.72} role="worker" mood="worried" facing="right" holding="wrench" />
            <rect x={-10} y={-32} width={175} height={58} rx={8} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.5} />
            <text x={77} y={-6} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
              1. رصد انحراف
            </text>
            <text x={77} y={16} textAnchor="middle" fill="#CBD5E1" fontSize={12} fontFamily={IBM_MONO}>
              EV &lt; PV // CV &lt; 0
            </text>
          </g>

          {/* STATION 2 (CENTER TOP): PM IMPACT ANALYSIS */}
          <g transform="translate(540, 90)">
            <CartoonCharacter x={-70} y={12} scale={0.72} role="pm" mood="focused" facing="right" holding="tablet" />
            <rect x={-15} y={-32} width={195} height={58} rx={8} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={82} y={-6} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
              2. تحليل الأثر (PM)
            </text>
            <text x={82} y={16} textAnchor="middle" fill="#CBD5E1" fontSize={12} fontFamily={IBM_MONO}>
              TIME + COST IMPACT
            </text>
          </g>

          {/* STATION 3 (RIGHT): CCB APPROVAL GATE */}
          <g transform="translate(920, 90)">
            <CartoonCharacter x={95} y={12} scale={0.75} role="sponsor" mood="happy" facing="left" holding="key" />
            <rect x={-95} y={-32} width={155} height={58} rx={8} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={-17} y={-6} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
              3. بوابة لجنة CCB
            </text>
            <text x={-17} y={16} textAnchor="middle" fill={PMP_THEME.gold} fontSize={12} fontWeight={800} fontFamily={IBM_MONO}>
              APPROVE / REJECT
            </text>
          </g>

          {/* STATION 4 (BOTTOM): UPDATE BASELINE ONLY AFTER APPROVAL */}
          <g transform="translate(540, 355)">
            <rect x={-185} y={-34} width={370} height={64} rx={10} fill={isApproved ? '#064E3B' : '#0F172A'} stroke={isApproved ? PMP_THEME.emerald : '#475569'} strokeWidth={3} />
            <text x={0} y={-4} textAnchor="middle" fill={isApproved ? '#FFFFFF' : '#94A3B8'} fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
              4. تحديث خط الأساس والخطة (Update Baseline)
            </text>
            <text x={0} y={20} textAnchor="middle" fill={isApproved ? PMP_THEME.gold : '#64748B'} fontSize={12} fontWeight={800} fontFamily={IBM_MONO}>
              {isApproved ? 'UNLOCKED BY APPROVED CR ✓' : 'LOCKED UNTIL CCB APPROVAL 🔒'}
            </text>
          </g>

          {/* MOVING CHANGE REQUEST (CR) DOCUMENT TRAVELING AROUND THE TRACK */}
          <g transform={`translate(${docX}, ${docY})`}>
            <rect x={-48} y={-24} width={96} height={48} rx={6} fill={isApproved ? PMP_THEME.emerald : PMP_THEME.gold} stroke="#0F172A" strokeWidth={2.5} />
            <text x={0} y={-2} textAnchor="middle" fill="#0F172A" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
              CR #104
            </text>
            <text x={0} y={15} textAnchor="middle" fill="#0F172A" fontSize={11} fontWeight={800} fontFamily={IBM_ARABIC}>
              {isApproved ? 'معتمد ✓' : 'طلب تغيير'}
            </text>
            {isApproved && (
              <circle cx={42} cy={-20} r={12 * stampPop} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
            )}
          </g>

          {/* Bottom Rule with proper RTL bidi */}
          <text
            x={600}
            y={442}
            textAnchor="middle"
            fill={PMP_THEME.warRoomText}
            fontSize={18}
            fontWeight={800}
            fontFamily={IBM_ARABIC}
            style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
          >
            لا تعدّل خط الأساس أبداً بدون طلب تغيير معتمد (Approved Change Request) من لجنة CCB!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
