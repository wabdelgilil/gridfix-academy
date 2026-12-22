import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01TuckmanWave: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const draw = interpolate(frame, [10, 240], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const s1 = spring({ frame: frame - 15, fps, config: SPRING_CRISP });
  const s2 = spring({ frame: frame - 65, fps, config: SPRING_CRISP });
  const s3 = spring({ frame: frame - 115, fps, config: SPRING_CRISP });
  const s4 = spring({ frame: frame - 165, fps, config: SPRING_CRISP });
  const s5 = spring({ frame: frame - 210, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="سلّم تطور الفريق (Tuckman: Forming → Performing)"
      statusLabel="TEAM DYNAMICS"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.2 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Mountain Trail Performance Path */}
          <path
            d="M 80 280 Q 210 250, 340 325 T 600 220 T 860 110 T 1100 190"
            fill="none"
            stroke={PMP_THEME.emerald}
            strokeWidth={6}
            strokeDasharray="1300"
            strokeDashoffset={1300 * (1 - draw)}
          />

          {/* 1. FORMING: Polite strangers meeting */}
          <g opacity={s1} transform="translate(130, 250)">
            <circle cx={-20} cy={-26} r={13} fill="#FDE68A" />
            <path d="M -32 10 L -27 -10 H -13 L -8 10 Z" fill="#38BDF8" />
            <circle cx={20} cy={-26} r={13} fill="#FDE68A" />
            <path d="M 8 10 L 13 -10 H 27 L 32 10 Z" fill="#0284C7" />
            <text x={0} y={-48} textAnchor="middle" fill="#38BDF8" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
              ? ?
            </text>
            <text x={0} y={42} textAnchor="middle" fill="#38BDF8" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              1. التكوين (Forming)
            </text>
            <text x={0} y={64} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_ARABIC}>
              تعارف وحذر ← توجيه مباشر
            </text>
          </g>

          {/* 2. STORMING: Friction & lightning bolt in the dip */}
          <g opacity={s2} transform="translate(345, 325)">
            <circle cx={-24} cy={-24} r={13} fill="#FDE68A" />
            <path d="M -36 12 L -31 -8 H -17 L -12 12 Z" fill="#EF4444" />
            <circle cx={24} cy={-24} r={13} fill="#FDE68A" />
            <path d="M 12 12 L 17 -8 H 31 L 36 12 Z" fill="#DC2626" />
            {/* Lightning Clash */}
            <polygon points="2,-46 -6,-28 2,-28 -4,-14 10,-32 2,-32" fill={PMP_THEME.gold} />
            <text x={0} y={42} textAnchor="middle" fill="#EF4444" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              2. العصف (Storming)
            </text>
            <text x={0} y={64} textAnchor="middle" fill="#FCA5A5" fontSize={13} fontFamily={IBM_ARABIC}>
              تضارب آراء ← تدريب وحل نزاع
            </text>
          </g>

          {/* 3. NORMING: Agreeing on shared charter */}
          <g opacity={s3} transform="translate(600, 215)">
            <circle cx={-22} cy={-24} r={13} fill="#FDE68A" />
            <path d="M -34 12 L -29 -8 H -15 L -10 12 Z" fill={PMP_THEME.gold} />
            <circle cx={22} cy={-24} r={13} fill="#FDE68A" />
            <path d="M 10 12 L 15 -8 H 29 L 34 12 Z" fill={PMP_THEME.gold} />
            <rect x={-12} y={-20} width={24} height={18} rx={3} fill="#FFFFFF" stroke={PMP_THEME.gold} strokeWidth={2} />
            <text x={0} y={42} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              3. التآلف (Norming)
            </text>
            <text x={0} y={64} textAnchor="middle" fill="#CBD5E1" fontSize={13} fontFamily={IBM_ARABIC}>
              ثقة وميثاق عمل مشترك
            </text>
          </g>

          {/* 4. PERFORMING: Peak Trophy & Autonomous High Speed */}
          <g opacity={s4} transform="translate(860, 105)">
            <circle cx={0} cy={-28} r={15} fill="#FDE68A" stroke={PMP_THEME.emerald} strokeWidth={2} />
            <path d="M -18 14 L -12 -10 H 12 L 18 14 Z" fill={PMP_THEME.emerald} />
            {/* Gold Star Trophy */}
            <polygon points="0,-64 6,-50 20,-50 9,-41 13,-27 0,-36 -13,-27 -9,-41 -20,-50 -6,-50" fill={PMP_THEME.gold} />
            <text x={0} y={42} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              4. الأداء الفائق (Performing)
            </text>
            <text x={0} y={64} textAnchor="middle" fill="#A7F3D0" fontSize={13} fontFamily={IBM_ARABIC}>
              إنتاجية عالية وتفويض كامل
            </text>
          </g>

          {/* 5. ADJOURNING: Celebration & Lessons Learned */}
          <g opacity={s5} transform="translate(1090, 195)">
            <rect x={-22} y={-28} width={44} height={36} rx={5} fill="#1E293B" stroke="#94A3B8" strokeWidth={2} />
            <text x={0} y={-5} textAnchor="middle" fill="#CBD5E1" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
              DONE ✓
            </text>
            <text x={0} y={42} textAnchor="middle" fill="#CBD5E1" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              5. الاختتام (Adjourning)
            </text>
            <text x={0} y={64} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_ARABIC}>
              تسليم وتوثيق الدروس
            </text>
          </g>

          <text x={600} y={438} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            تذكّر: عند انضمام عضو جديد أو رحيل عضو، يعود الفريق مؤقتاً لمرحلة التكوين أو العصف!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
