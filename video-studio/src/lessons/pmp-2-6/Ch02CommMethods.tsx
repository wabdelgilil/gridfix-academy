import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02CommMethods: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const c2 = spring({ frame: frame - 26, fps, config: SPRING_CRISP });
  const c3 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });

  const waveDash = -(frame * 2.2) % 30;
  const envX = interpolate((frame % 70) / 70, [0, 1], [-55, 55]);
  const pullY = interpolate((frame % 70) / 70, [0, 1], [-26, 26]);

  return (
    <ExecutiveBoardFrame
      title="طرق التواصل الثلاث (Interactive • Push • Pull)"
      statusLabel="COMMUNICATION MODES"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.6 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 32px' }}>
        <svg viewBox="0 0 1200 480" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* 1. INTERACTIVE COMMUNICATION */}
          <g opacity={c1} transform="translate(30, 30)">
            <rect x={0} y={0} width={355} height={420} rx={10} fill="rgba(16, 185, 129, 0.06)" stroke={PMP_THEME.emerald} strokeWidth={2} />
            <rect x={0} y={0} width={355} height={44} rx={10} fill="rgba(16, 185, 129, 0.18)" />
            <text x={177} y={29} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              تفاعلي (Interactive)
            </text>

            {/* Bidirectional Sync Visual */}
            <g transform="translate(177, 165)">
              <circle cx={-85} cy={0} r={24} fill={PMP_THEME.emerald} />
              <text x={-85} y={6} textAnchor="middle" fill="#FFF" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                PM
              </text>
              <circle cx={85} cy={0} r={24} fill={PMP_THEME.emerald} />
              <text x={85} y={6} textAnchor="middle" fill="#FFF" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                TEAM
              </text>
              <path d="M -52 -12 Q 0 -40, 52 -12" fill="none" stroke={PMP_THEME.gold} strokeWidth={3} strokeDasharray="6,4" strokeDashoffset={waveDash} />
              <path d="M 52 12 Q 0 40, -52 12" fill="none" stroke={PMP_THEME.emerald} strokeWidth={3} strokeDasharray="6,4" strokeDashoffset={waveDash} />
            </g>

            <rect x={24} y={268} width={307} height={124} rx={8} fill="rgba(15, 23, 42, 0.85)" stroke={PMP_THEME.emerald} strokeWidth={1.5} />
            <text x={177} y={302} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={17} fontWeight={700} fontFamily={IBM_ARABIC}>
              اجتماع، مكالمة فيديو، أو ورشة عمل
            </text>
            <text x={177} y={334} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={700} fontFamily={IBM_ARABIC}>
              أسرع وسيلة لبناء الفهم وحل الخلاف
            </text>
            <text x={177} y={368} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
              REAL-TIME // TWO-WAY
            </text>
          </g>

          {/* 2. PUSH COMMUNICATION */}
          <g opacity={c2} transform="translate(422, 30)">
            <rect x={0} y={0} width={355} height={420} rx={10} fill="rgba(245, 158, 11, 0.06)" stroke={PMP_THEME.gold} strokeWidth={2} />
            <rect x={0} y={0} width={355} height={44} rx={10} fill="rgba(245, 158, 11, 0.18)" />
            <text x={177} y={29} textAnchor="middle" fill={PMP_THEME.gold} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              دفع (Push)
            </text>

            {/* Flying Envelope One-Way Visual */}
            <g transform="translate(177, 165)">
              <line x1={-90} y1={0} x2={90} y2={0} stroke="#475569" strokeWidth={2} strokeDasharray="5,5" />
              {/* Flying Envelope */}
              <g transform={`translate(${envX}, -16)`}>
                <rect x={-24} y={-16} width={48} height={32} rx={4} fill={PMP_THEME.gold} />
                <polyline points="-24,-16 0,4 24,-16" fill="none" stroke="#0B1320" strokeWidth={2.5} />
              </g>
              {/* Inbox Tray */}
              <path d="M 70 6 H 112 V 30 H 70 Z" fill="rgba(245, 158, 11, 0.25)" stroke={PMP_THEME.gold} strokeWidth={2} />
            </g>

            <rect x={24} y={268} width={307} height={124} rx={8} fill="rgba(15, 23, 42, 0.85)" stroke={PMP_THEME.gold} strokeWidth={1.5} />
            <text x={177} y={302} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={17} fontWeight={700} fontFamily={IBM_ARABIC}>
              بريد إلكتروني، مذكرة، أو تقرير دوري
            </text>
            <text x={177} y={334} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={700} fontFamily={IBM_ARABIC}>
              يصل للمتلقي لكن دون ضمان الفهم
            </text>
            <text x={177} y={368} textAnchor="middle" fill={PMP_THEME.gold} fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
              ONE-WAY // NO CONFIRMATION
            </text>
          </g>

          {/* 3. PULL COMMUNICATION */}
          <g opacity={c3} transform="translate(814, 30)">
            <rect x={0} y={0} width={355} height={420} rx={10} fill="rgba(56, 189, 248, 0.06)" stroke="#38BDF8" strokeWidth={2} />
            <rect x={0} y={0} width={355} height={44} rx={10} fill="rgba(56, 189, 248, 0.18)" />
            <text x={177} y={29} textAnchor="middle" fill="#38BDF8" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              سحب (Pull)
            </text>

            {/* Knowledge Vault + Download Arrow */}
            <g transform="translate(177, 165)">
              {/* Server / Wiki Vault */}
              <rect x={-46} y={-56} width={92} height={42} rx={6} fill="rgba(56, 189, 248, 0.2)" stroke="#38BDF8" strokeWidth={2.5} />
              <text x={0} y={-30} textAnchor="middle" fill="#38BDF8" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
                WIKI / PORTAL
              </text>
              {/* Animated Pull Arrow */}
              <line x1={0} y1={-10} x2={0} y2={42} stroke="#38BDF8" strokeWidth={3} />
              <circle cx={0} cy={14 + pullY * 0.45} r={6} fill={PMP_THEME.gold} />
              {/* User Terminal */}
              <rect x={-32} y={44} width={64} height={22} rx={4} fill="#1E293B" stroke="#38BDF8" strokeWidth={2} />
            </g>

            <rect x={24} y={268} width={307} height={124} rx={8} fill="rgba(15, 23, 42, 0.85)" stroke="#38BDF8" strokeWidth={1.5} />
            <text x={177} y={302} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={17} fontWeight={700} fontFamily={IBM_ARABIC}>
              بوابة معرفة، مستودع ملفات، أو Wiki
            </text>
            <text x={177} y={334} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={700} fontFamily={IBM_ARABIC}>
              للملفات الكبيرة والمراجعة وقت الحاجة
            </text>
            <text x={177} y={368} textAnchor="middle" fill="#38BDF8" fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
              SELF-SERVICE // LARGE DATA
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
