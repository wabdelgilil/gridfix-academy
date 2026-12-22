import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03ExpectationNeg: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const protoDrop = spring({ frame: frame - 42, fps, config: SPRING_CRISP });

  // Scale starts tilted (-11 deg) and levels to 0 deg once the Early Prototype drops in
  const tiltAngle = interpolate(protoDrop, [0, 1], [-11, 0]);
  const protoY = interpolate(protoDrop, [0, 1], [60, 145]);

  return (
    <ExecutiveBoardFrame
      title="تفاوض التوقعات المتعارضة — تفعيل التجارب المبكرة"
      statusLabel="ALIGNMENT"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 2.5 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 32px' }}>
        <svg viewBox="0 0 1200 480" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* CENTER FULCRUM PILLAR */}
          <polygon points="560,415 640,415 600,255" fill="#1E293B" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
          <rect x={480} y={415} width={240} height={18} rx={4} fill={PMP_THEME.emeraldDeep} />

          {/* ROTATING BALANCE BEAM & PANS */}
          <g transform={`translate(600, 255) rotate(${tiltAngle})`}>
            <line x1={-360} y1={0} x2={360} y2={0} stroke={PMP_THEME.gold} strokeWidth={7} strokeLinecap="round" />
            <circle cx={0} cy={0} r={12} fill={PMP_THEME.gold} stroke="#0B1320" strokeWidth={3} />

            {/* LEFT PAN: FINANCE (BUDGET / COST CUT) */}
            <g transform="translate(-360, 0)">
              <line x1={0} y1={0} x2={-90} y2={95} stroke="#94A3B8" strokeWidth={2} />
              <line x1={0} y1={0} x2={90} y2={95} stroke="#94A3B8" strokeWidth={2} />
              <rect x={-145} y={95} width={290} height={105} rx={8} fill="rgba(245, 158, 11, 0.14)" stroke={PMP_THEME.gold} strokeWidth={2} />
              {/* Coin Stack Icon */}
              <ellipse cx={-95} cy={135} rx={22} ry={8} fill={PMP_THEME.gold} />
              <ellipse cx={-95} cy={148} rx={22} ry={8} fill="#D97706" />
              <ellipse cx={-95} cy={161} rx={22} ry={8} fill="#B45309" />
              <text x={35} y={136} textAnchor="middle" fill={PMP_THEME.gold} fontSize={21} fontWeight={800} fontFamily={IBM_ARABIC}>
                الإدارة المالية
              </text>
              <text x={35} y={164} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={15} fontFamily={IBM_ARABIC}>
                خفض التكلفة والالتزام بالميزانية
              </text>
              <text x={35} y={185} textAnchor="middle" fill={PMP_THEME.gold} fontSize={12} fontWeight={700} fontFamily={IBM_MONO}>
                BUDGET CAP
              </text>
            </g>

            {/* RIGHT PAN: OPERATIONS (QUALITY / FEATURES) */}
            <g transform="translate(360, 0)">
              <line x1={0} y1={0} x2={-90} y2={95} stroke="#94A3B8" strokeWidth={2} />
              <line x1={0} y1={0} x2={90} y2={95} stroke="#94A3B8" strokeWidth={2} />
              <rect x={-145} y={95} width={290} height={105} rx={8} fill="rgba(56, 189, 248, 0.14)" stroke="#38BDF8" strokeWidth={2} />
              {/* Gear Icon */}
              <g transform="translate(-95, 148)">
                <circle cx={0} cy={0} r={18} fill="none" stroke="#38BDF8" strokeWidth={6} strokeDasharray="7,5" />
                <circle cx={0} cy={0} r={7} fill="#38BDF8" />
              </g>
              <text x={35} y={136} textAnchor="middle" fill="#38BDF8" fontSize={21} fontWeight={800} fontFamily={IBM_ARABIC}>
                إدارة التشغيل
              </text>
              <text x={35} y={164} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={15} fontFamily={IBM_ARABIC}>
                أعلى جودة وميزات إضافية
              </text>
              <text x={35} y={185} textAnchor="middle" fill="#38BDF8" fontSize={12} fontWeight={700} fontFamily={IBM_MONO}>
                SCOPE &amp; QUALITY
              </text>
            </g>
          </g>

          {/* DROPPING PROTOTYPE ALIGNMENT BLOCK */}
          <g transform={`translate(600, ${protoY})`} opacity={protoDrop}>
            <rect x={-145} y={-50} width={290} height={82} rx={10} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={0} y={-16} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              نموذج أولي مبكر (Early Prototype)
            </text>
            <text x={0} y={12} textAnchor="middle" fill={PMP_THEME.gold} fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
              ALIGNED EXPECTATIONS // ZERO SURPRISES
            </text>
          </g>

          {/* BOTTOM SUMMARY */}
          <text x={600} y={462} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={17} fontWeight={700} fontFamily={IBM_ARABIC}>
            المراجعة المبكرة بالنماذج الأولية (Demos) تحسم التعارض قبل فوات الأوان
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
