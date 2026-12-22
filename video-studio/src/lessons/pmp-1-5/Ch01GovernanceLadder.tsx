import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01GovernanceLadder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const buildingEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const elevatorY = interpolate(frame, [30, 120, 220], [315, 200, 88], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="حوكمة المشروع: من يملك القرار ومتى نُصعّد (Escalation)؟"
      statusLabel="DECISION RIGHTS"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 1.5 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={buildingEnter}>
          <line x1={40} y1={415} x2={1160} y2={415} stroke="#334155" strokeWidth={4} />

          {/* LEFT: GLASS ELEVATOR SHAFT */}
          <rect x={95} y={48} width={78} height={367} rx={6} fill="#0F172A" stroke="#475569" strokeWidth={3} />
          <line x1={134} y1={48} x2={134} y2={415} stroke="#334155" strokeWidth={2} strokeDasharray="6,4" />
          <g transform={`translate(103, ${elevatorY})`}>
            <rect width={62} height={62} rx={6} fill="rgba(245, 158, 11, 0.2)" stroke={PMP_THEME.gold} strokeWidth={3} />
            <circle cx={31} cy={22} r={10} fill="#FDE68A" />
            <path d="M 19 50 L 23 34 H 39 L 43 50 Z" fill={PMP_THEME.gold} />
            <text x={31} y={-8} textAnchor="middle" fill={PMP_THEME.gold} fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
              UP ↑
            </text>
          </g>

          {/* FLOOR 3 (TOP): STEERING COMMITTEE BOARDROOM */}
          <g transform="translate(210, 48)">
            <rect width={910} height={106} rx={6} fill="rgba(245, 158, 11, 0.08)" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <CartoonCharacter x={95} y={66} scale={0.58} role="sponsor" mood="focused" facing="right" />
            <CartoonCharacter x={155} y={66} scale={0.58} role="sponsor" mood="happy" facing="left" holding="clipboard" />
            <text x={880} y={44} textAnchor="end" fill={PMP_THEME.gold} fontSize={22} fontWeight={800} fontFamily={IBM_ARABIC}>
              لجنة التوجيه (Steering Committee)
            </text>
            <text x={880} y={76} textAnchor="end" fill="#CBD5E1" fontSize={16} fontFamily={IBM_ARABIC}>
              قرارات استراتيجية عابرة للأقسام، واعتماد الميزانيات الكبرى أو إيقاف المشروع
            </text>
          </g>

          {/* FLOOR 2 (MIDDLE): SPONSOR SUITE */}
          <g transform="translate(210, 174)">
            <rect width={910} height={106} rx={6} fill="rgba(56, 189, 248, 0.08)" stroke="#38BDF8" strokeWidth={2.5} />
            <CartoonCharacter x={125} y={66} scale={0.62} role="sponsor" mood="happy" facing="right" holding="key" />
            <text x={880} y={44} textAnchor="end" fill="#38BDF8" fontSize={22} fontWeight={800} fontFamily={IBM_ARABIC}>
              الراعي (Project Sponsor)
            </text>
            <text x={880} y={76} textAnchor="end" fill="#CBD5E1" fontSize={16} fontFamily={IBM_ARABIC}>
              يملك الميثاق والتمويل، يحمي قيمة المشروع، ويبت في التغييرات خارج صلاحية المدير
            </text>
          </g>

          {/* FLOOR 1 (GROUND): PM OPERATIONS ROOM */}
          <g transform="translate(210, 300)">
            <rect width={910} height={106} rx={6} fill="rgba(16, 185, 129, 0.08)" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <CartoonCharacter x={95} y={66} scale={0.6} role="pm" mood="happy" facing="right" holding="tablet" />
            <CartoonCharacter x={155} y={66} scale={0.58} role="dev" mood="focused" facing="left" />
            <CartoonSpeechBubble x={245} y={32} w={130} text="تنفيذ يومي!" color="#064E3B" bg="#ECFDF5" tail="left" />
            <text x={880} y={44} textAnchor="end" fill={PMP_THEME.emerald} fontSize={22} fontWeight={800} fontFamily={IBM_ARABIC}>
              مدير المشروع (Project Manager)
            </text>
            <text x={880} y={76} textAnchor="end" fill="#CBD5E1" fontSize={16} fontFamily={IBM_ARABIC}>
              يدير التنفيذ اليومي والتكامل والمخاطر والفريق ضمن حدود الميثاق المعتمد
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
