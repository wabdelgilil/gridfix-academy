import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03DirVsCtrl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 28, fps, config: SPRING_CRISP });

  // Marionette tug oscillation
  const tugY = Math.sin(frame * 0.14) * 7;
  // Compass needle rotation & highway flow
  const needleAngle = interpolate(Math.sin(frame * 0.08), [-1, 1], [-18, 18]);
  const dashOffset = -(frame * 2.4) % 40;
  const runnerProgress = ((frame - 30) * 0.012) % 1;
  const runnerX = frame > 30 ? interpolate(runnerProgress, [0, 1], [670, 1080]) : 670;

  return (
    <ExecutiveBoardFrame
      title="التوجيه (Direction) مقابل التحكم الدقيق (Micromanagement)"
      statusLabel="EMPOWERMENT"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.1 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 32px' }}>
        <svg viewBox="0 0 1200 480" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <defs>
            <marker id="arrowGoldDir" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill={PMP_THEME.gold} />
            </marker>
            <marker id="arrowEmDir" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill={PMP_THEME.emerald} />
            </marker>
          </defs>

          {/* LEFT PANEL: MICROMANAGEMENT (CONTROL) */}
          <g opacity={leftEnter}>
            <rect
              x={30}
              y={24}
              width={530}
              height={432}
              rx={10}
              fill="rgba(220, 38, 38, 0.06)"
              stroke={PMP_THEME.crimson}
              strokeWidth={2}
            />
            <rect x={30} y={24} width={530} height={44} rx={10} fill="rgba(220, 38, 38, 0.16)" />
            <text
              x={295}
              y={53}
              textAnchor="middle"
              fill={PMP_THEME.crimson}
              fontSize={20}
              fontWeight={800}
              fontFamily={IBM_ARABIC}
            >
              التحكم الدقيق (Micromanagement)
            </text>

            {/* Marionette Control Crossbar */}
            <g transform={`translate(0, ${tugY})`}>
              <line x1={190} y1={110} x2={400} y2={110} stroke={PMP_THEME.crimson} strokeWidth={6} strokeLinecap="round" />
              <line x1={295} y1={85} x2={295} y2={135} stroke={PMP_THEME.crimson} strokeWidth={4} />
              <circle cx={295} cy={110} r={8} fill={PMP_THEME.gold} />
              {/* Control Strings */}
              <line x1={205} y1={110} x2={165} y2={245} stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4,3" />
              <line x1={295} y1={135} x2={295} y2={245} stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4,3" />
              <line x1={385} y1={110} x2={425} y2={245} stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4,3" />
            </g>

            {/* Rigid Boxed Team Silhouettes */}
            {[165, 295, 425].map((cx, idx) => (
              <g key={idx}>
                <rect
                  x={cx - 42}
                  y={228}
                  width={84}
                  height={116}
                  rx={6}
                  fill="rgba(15, 23, 42, 0.75)"
                  stroke={PMP_THEME.crimson}
                  strokeWidth={1.5}
                  strokeDasharray="6,4"
                />
                {/* Head */}
                <circle cx={cx} cy={258} r={14} fill="#64748B" />
                {/* Body */}
                <path d={`M ${cx - 20} 308 C ${cx - 20} 282, ${cx + 20} 282, ${cx + 20} 308 Z`} fill="#475569" />
                {/* Padlock indicator */}
                <rect x={cx - 8} y={316} width={16} height={12} rx={2} fill={PMP_THEME.crimson} />
                <path d={`M ${cx - 5} 316 V 311 A 5 5 0 0 1 ${cx + 5} 311 V 316`} fill="none" stroke={PMP_THEME.crimson} strokeWidth={2} />
              </g>
            ))}

            {/* Bottleneck Warning Bar */}
            <rect x={70} y={372} width={450} height={60} rx={6} fill="rgba(15, 23, 42, 0.85)" stroke={PMP_THEME.crimson} strokeWidth={1.5} />
            <text x={295} y={397} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={16} fontWeight={700} fontFamily={IBM_ARABIC}>
              إملاء كل خطوة صغيرة ← اختناق القرار وقتل الإبداع
            </text>
            <text x={295} y={420} textAnchor="middle" fill={PMP_THEME.crimson} fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
              BOTTLENECK: HIGH // AUTONOMY: 0%
            </text>
          </g>

          {/* CENTER DIVIDER VS */}
          <line x1={600} y1={40} x2={600} y2={440} stroke={PMP_THEME.warRoomBorder} strokeWidth={2} strokeDasharray="8,6" />
          <circle cx={600} cy={240} r={24} fill={PMP_THEME.warRoomBg} stroke={PMP_THEME.gold} strokeWidth={2.5} />
          <text x={600} y={246} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
            VS
          </text>

          {/* RIGHT PANEL: DIRECTION & EMPOWERMENT */}
          <g opacity={rightEnter}>
            <rect
              x={640}
              y={24}
              width={530}
              height={432}
              rx={10}
              fill="rgba(16, 185, 129, 0.06)"
              stroke={PMP_THEME.emerald}
              strokeWidth={2}
            />
            <rect x={640} y={24} width={530} height={44} rx={10} fill="rgba(16, 185, 129, 0.16)" />
            <text
              x={905}
              y={53}
              textAnchor="middle"
              fill={PMP_THEME.emerald}
              fontSize={20}
              fontWeight={800}
              fontFamily={IBM_ARABIC}
            >
              التوجيه والتمكين (Servant Direction)
            </text>

            {/* Compass ("WHY & WHAT") */}
            <g transform="translate(725, 165)">
              <circle cx={0} cy={0} r={46} fill="rgba(15, 23, 42, 0.85)" stroke={PMP_THEME.gold} strokeWidth={3} />
              <circle cx={0} cy={0} r={38} fill="none" stroke={PMP_THEME.emerald} strokeWidth={1} strokeDasharray="3,4" />
              <text x={0} y={-24} textAnchor="middle" fill={PMP_THEME.gold} fontSize={11} fontWeight={800} fontFamily={IBM_MONO}>
                GOAL
              </text>
              <g transform={`rotate(${needleAngle})`}>
                <polygon points="0,-28 7,0 0,6 -7,0" fill={PMP_THEME.gold} />
                <polygon points="0,28 7,0 0,-6 -7,0" fill="#64748B" />
              </g>
              <circle cx={0} cy={0} r={5} fill="#FFF" />
            </g>
            <text x={725} y={232} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={700} fontFamily={IBM_ARABIC}>
              لماذا وماذا (Vision)
            </text>

            {/* Open Highway Lanes ("HOW") */}
            {[125, 175, 225].map((yPos, idx) => (
              <g key={idx}>
                <path
                  d={`M 790 ${yPos} Q 920 ${yPos + (idx === 0 ? -15 : idx === 2 ? 15 : 0)}, 1075 175`}
                  fill="none"
                  stroke={PMP_THEME.emerald}
                  strokeWidth={2.5}
                  strokeDasharray="10,8"
                  strokeDashoffset={dashOffset}
                  markerEnd="url(#arrowEmDir)"
                />
              </g>
            ))}

            {/* Animated Empowered Team Nodes */}
            <g>
              <circle cx={runnerX} cy={175} r={10} fill={PMP_THEME.gold} />
              <circle cx={Math.max(790, runnerX - 65)} cy={140} r={8} fill={PMP_THEME.emerald} />
              <circle cx={Math.max(790, runnerX - 40)} cy={210} r={8} fill={PMP_THEME.emerald} />
            </g>

            {/* Target Flag */}
            <g transform="translate(1095, 130)">
              <line x1={0} y1={0} x2={0} y2={78} stroke={PMP_THEME.gold} strokeWidth={3.5} />
              <polygon points="0,2 42,16 0,30" fill={PMP_THEME.emerald} />
              <text x={0} y={96} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                OUTCOME
              </text>
            </g>

            {/* Team Collaboration Silhouettes */}
            <g transform="translate(905, 305)">
              {[-80, 0, 80].map((dx, i) => (
                <g key={i} transform={`translate(${dx}, 0)`}>
                  <circle cx={0} cy={-18} r={14} fill={PMP_THEME.emerald} />
                  <path d="M -18 22 C -18 -2, 18 -2, 18 22 Z" fill="rgba(16, 185, 129, 0.45)" stroke={PMP_THEME.emerald} strokeWidth={1.5} />
                </g>
              ))}
              <line x1={-60} y1={0} x2={60} y2={0} stroke={PMP_THEME.gold} strokeWidth={2} strokeDasharray="4,3" />
            </g>

            {/* Empowerment Status Bar */}
            <rect x={680} y={372} width={450} height={60} rx={6} fill="rgba(15, 23, 42, 0.85)" stroke={PMP_THEME.emerald} strokeWidth={1.5} />
            <text x={905} y={397} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={16} fontWeight={700} fontFamily={IBM_ARABIC}>
              القيادة توضح الهدف ← والفريق الخبير يبتكر «كيف»
            </text>
            <text x={905} y={420} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
              AUTONOMY: HIGH // TRUST &amp; VELOCITY: +85%
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
