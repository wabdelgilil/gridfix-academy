import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04PerfFeedback: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 26, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="كيف تعالج تراجع أداء أحد أعضاء الفريق؟"
      statusLabel="COACHING FIRST"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.2 // 04 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#334155" strokeWidth={3} />

          {/* ================= LEFT STORY: PUBLIC SHAMING / IMMEDIATE HR ================= */}
          <g opacity={leftEnter}>
            <CartoonCharacter x={125} y={308} scale={1.05} role="sponsor" mood="angry" facing="right" shirtColor="#DC2626" holding="megaphone" />
            <CartoonSpeechBubble x={165} y={145} w={175} text="أداؤك سيئ أمام الجميع!" color="#DC2626" bg="#FEF2F2" />

            {/* Embarrassed Member + Watching Crowd */}
            <CartoonCharacter x={320} y={308} scale={0.95} role="dev" mood="worried" facing="left" />
            <CartoonCharacter x={425} y={308} scale={0.85} role="worker" mood="worried" facing="left" />
            <CartoonCharacter x={495} y={308} scale={0.85} role="stakeholder" mood="worried" facing="left" />

            {/* Red X Stamp */}
            <g transform="translate(260, 210)">
              <line x1={-24} y1={-24} x2={24} y2={24} stroke={PMP_THEME.crimson} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
              <line x1={24} y1={-24} x2={-24} y2={24} stroke={PMP_THEME.crimson} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
            </g>

            <text x={300} y={422} textAnchor="middle" fill={PMP_THEME.crimson} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              خطأ شائع: إحراج العضو علناً أو رفعه لـ HR فوراً
            </text>
          </g>

          <line x1={595} y1={45} x2={595} y2={375} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* ================= RIGHT STORY: PRIVATE 1-ON-1 COACHING ROOM ================= */}
          <g opacity={rightEnter}>
            <rect
              x={645}
              y={70}
              width={500}
              height={305}
              rx={14}
              fill="rgba(16, 185, 129, 0.08)"
              stroke={PMP_THEME.emerald}
              strokeWidth={2.5}
            />
            <rect x={815} y={55} width={160} height={28} rx={6} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.emerald} strokeWidth={1.5} />
            <text x={895} y={74} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
              PRIVATE 1-ON-1 ROOM
            </text>

            {/* PM Coaching Member privately across table */}
            <CartoonCharacter x={755} y={308} scale={1.05} role="pm" mood="happy" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={765} y={145} w={175} text="ما العائق؟ لنتدرب معاً" color="#064E3B" bg="#ECFDF5" />

            <CartoonCharacter x={1025} y={308} scale={1.05} role="dev" mood="happy" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={1015} y={145} w={165} text="شكراً لتفهمك!" color="#0369A1" bg="#E0F2FE" />

            <text x={895} y={422} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              القرار الصحيح: جلسة فردية سرية لفهم السبب الجذري والتدريب
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
