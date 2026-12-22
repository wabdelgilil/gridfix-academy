import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01ServantLeader: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 24, fps, config: SPRING_CRISP });
  const boulderLift = interpolate(frame, [45, 130], [0, 95], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const runnerX = interpolate(frame, [110, 240], [670, 1020], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="القيادة الخادمة (Servant Leadership) — إزالة العوائق أمام الفريق"
      statusLabel="PEOPLE 33% // LEADERSHIP"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.1 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#334155" strokeWidth={4} />

          {/* ================= LEFT STORY: COMMAND BOSS ON THRONE + BLOCKED TEAM ================= */}
          <g opacity={leftEnter}>
            <rect x={125} y={185} width={115} height={190} rx={6} fill="#1E293B" stroke="#EF4444" strokeWidth={2.5} />
            <CartoonCharacter x={182} y={120} scale={1.0} role="sponsor" mood="angry" facing="right" shirtColor="#DC2626" holding="megaphone" />
            <CartoonSpeechBubble x={210} y={24} w={165} text="نفّذوا فوراً!" color="#DC2626" bg="#FEF2F2" />

            {/* Brick Wall Blocker */}
            <rect x={310} y={235} width={48} height={140} fill="#7F1D1D" stroke="#EF4444" strokeWidth={2} />
            <text x={334} y={310} textAnchor="middle" fill="#FCA5A5" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} transform="rotate(-90 334 310)">
              عائق عمل
            </text>

            <CartoonCharacter x={420} y={310} scale={0.95} role="worker" mood="worried" facing="left" />
            <CartoonCharacter x={495} y={310} scale={0.95} role="dev" mood="worried" facing="left" />

            <text x={295} y={422} textAnchor="middle" fill="#EF4444" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              تحكم تقليدي: أوامر من أعلى ← والفريق محبوس خلف العوائق
            </text>
          </g>

          <line x1={595} y1={45} x2={595} y2={375} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* ================= RIGHT STORY: SERVANT LEADER LIFTING BOULDER SO TEAM SPRINTS ================= */}
          <g opacity={rightEnter}>
            <rect x={630} y={365} width={520} height={10} rx={4} fill={PMP_THEME.emerald} />

            {/* Servant Leader lifting blocker */}
            <CartoonCharacter x={875} y={308} scale={1.05} role="pm" mood="happy" facing="left" />
            <g transform={`translate(875, ${200 - boulderLift})`}>
              <circle cx={0} cy={0} r={34} fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={3} />
              <text x={0} y={6} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC}>
                عائق
              </text>
            </g>
            <CartoonSpeechBubble x={875} y={55} w={175} text="أزلتُ العائق، انطلقوا!" color="#064E3B" bg="#ECFDF5" />

            {/* Team Member Sprinting Freely Past Leader */}
            <CartoonCharacter x={runnerX} y={308} scale={0.95} role="dev" mood="happy" facing="right" holding="tablet" />

            {/* Value Goal Flag */}
            <g transform="translate(1105, 255)">
              <line x1={0} y1={0} x2={0} y2={110} stroke={PMP_THEME.gold} strokeWidth={4} />
              <polygon points="0,2 44,18 0,34" fill={PMP_THEME.emerald} />
              <text x={0} y={-12} textAnchor="middle" fill={PMP_THEME.gold} fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
                VALUE
              </text>
            </g>

            <text x={890} y={422} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              القيادة الخادمة: القائد يزيل العوائق ← والفريق ينطلق نحو القيمة!
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
