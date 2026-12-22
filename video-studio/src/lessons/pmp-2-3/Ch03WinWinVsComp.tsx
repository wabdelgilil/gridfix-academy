import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03WinWinVsComp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 28, fps, config: SPRING_CRISP });
  const bridgeProgress = interpolate(frame, [20, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sliceShift = Math.sin(frame * 0.1) * 5;

  return (
    <ExecutiveBoardFrame
      title="التعاون (Win-Win) مقابل التسوية (Compromise)"
      statusLabel="TKI COMPARISON"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.3 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 32px' }}>
        <svg viewBox="0 0 1200 480" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* LEFT PANEL: COLLABORATE (WIN-WIN) */}
          <g opacity={leftEnter}>
            <rect
              x={30}
              y={24}
              width={540}
              height={432}
              rx={10}
              fill="rgba(16, 185, 129, 0.06)"
              stroke={PMP_THEME.emerald}
              strokeWidth={2}
            />
            <rect x={30} y={24} width={540} height={44} rx={10} fill="rgba(16, 185, 129, 0.18)" />
            <text x={300} y={53} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              التعاون وحل المشكلات (Collaborate // Win-Win)
            </text>

            {/* Two Peaks + Bridge */}
            <path d="M 80 290 L 180 185 L 245 290 Z" fill="rgba(16, 185, 129, 0.22)" stroke={PMP_THEME.emerald} strokeWidth={2} />
            <path d="M 355 290 L 420 185 L 520 290 Z" fill="rgba(16, 185, 129, 0.22)" stroke={PMP_THEME.emerald} strokeWidth={2} />
            {/* Animated Bridge Arch */}
            <path
              d="M 180 185 Q 300 120, 420 185"
              fill="none"
              stroke={PMP_THEME.gold}
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray={280}
              strokeDashoffset={280 * (1 - bridgeProgress)}
            />
            {/* Party A & B Nodes */}
            <circle cx={180} cy={175} r={16} fill={PMP_THEME.emerald} />
            <text x={180} y={180} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
              A
            </text>
            <circle cx={420} cy={175} r={16} fill={PMP_THEME.emerald} />
            <text x={420} y={180} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
              B
            </text>

            {/* Shared Value Crest */}
            <g transform="translate(300, 145)">
              <circle cx={0} cy={0} r={28} fill={PMP_THEME.warRoomBg} stroke={PMP_THEME.gold} strokeWidth={2.5} />
              <text x={0} y={-2} textAnchor="middle" fill={PMP_THEME.gold} fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
                WIN
              </text>
              <text x={0} y={12} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
                WIN
              </text>
            </g>

            {/* Explanation Box */}
            <rect x={60} y={336} width={480} height={94} rx={8} fill="rgba(15, 23, 42, 0.85)" stroke={PMP_THEME.emerald} strokeWidth={1.5} />
            <text x={300} y={366} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={17} fontWeight={700} fontFamily={IBM_ARABIC}>
              دمج وجهات النظر لإيجاد حل جذري يرضي الطرفين
            </text>
            <text x={300} y={394} textAnchor="middle" fill={PMP_THEME.gold} fontSize={14} fontWeight={700} fontFamily={IBM_ARABIC}>
              الخيار الأفضل في PMP عند توفر الوقت الكافي
            </text>
            <text x={300} y={418} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
              PERMANENT FIX // HIGH TRUST
            </text>
          </g>

          {/* RIGHT PANEL: COMPROMISE (GIVE & TAKE) */}
          <g opacity={rightEnter}>
            <rect
              x={630}
              y={24}
              width={540}
              height={432}
              rx={10}
              fill="rgba(56, 189, 248, 0.06)"
              stroke="#38BDF8"
              strokeWidth={2}
            />
            <rect x={630} y={24} width={540} height={44} rx={10} fill="rgba(56, 189, 248, 0.16)" />
            <text x={900} y={53} textAnchor="middle" fill="#38BDF8" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              التسوية والحل الوسط (Compromise)
            </text>

            {/* Split Pie Diagram */}
            <g transform="translate(900, 200)">
              {/* Left Half pulling left */}
              <g transform={`translate(${-8 - sliceShift}, 0)`}>
                <path d="M 0 -64 A 64 64 0 0 0 0 64 Z" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" strokeWidth={2.5} />
                <text x={-28} y={6} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                  50%
                </text>
              </g>
              {/* Right Half pulling right */}
              <g transform={`translate(${8 + sliceShift}, 0)`}>
                <path d="M 0 -64 A 64 64 0 0 1 0 64 Z" fill="rgba(245, 158, 11, 0.25)" stroke={PMP_THEME.gold} strokeWidth={2.5} />
                <text x={28} y={6} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                  50%
                </text>
              </g>
              {/* Center Divider Arrows */}
              <line x1={0} y1={-76} x2={0} y2={76} stroke="#94A3B8" strokeWidth={2} strokeDasharray="4,4" />
            </g>

            {/* Explanation Box */}
            <rect x={660} y={336} width={480} height={94} rx={8} fill="rgba(15, 23, 42, 0.85)" stroke="#38BDF8" strokeWidth={1.5} />
            <text x={900} y={366} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={17} fontWeight={700} fontFamily={IBM_ARABIC}>
              كل طرف يتنازل عن جزء من مطالبه لفك الجمود سريعاً
            </text>
            <text x={900} y={394} textAnchor="middle" fill="#38BDF8" fontSize={14} fontWeight={700} fontFamily={IBM_ARABIC}>
              حل مؤقت عملي عندما يضيق الوقت ويتكافأ الطرفان
            </text>
            <text x={900} y={418} textAnchor="middle" fill="#94A3B8" fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
              LOSE-LOSE / GIVE-AND-TAKE // DEADLOCK BREAKER
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
