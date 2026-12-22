import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03HybridMachine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const baseEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const agileEnter = spring({ frame: frame - 26, fps, config: SPRING_CRISP });
  const rot1 = (frame * 2.5) % 360;
  const rot2 = -(frame * 2.5) % 360;
  const dataFlow = -(frame * 2.8) % 24;

  return (
    <ExecutiveBoardFrame
      title="النهج الهجين (Hybrid): عتاد تنبؤي + برمجيات رشيقة"
      statusLabel="HYBRID ARCHITECTURE"
      statusColor={PMP_THEME.goldBright}
      sheetLabel="PMP 1.4 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* ================= TOP LAYER: AGILE SOFTWARE LAB (ITERATIVE SPRINTS) ================= */}
          <g opacity={agileEnter}>
            {/* Agile Lab Ceiling / Cloud */}
            <text x={600} y={48} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              الطبقة العليا (Agile): فريق البرمجيات يطلق تحديثات سريعة كل أسبوعين
            </text>

            {/* 2 Developers at Glowing Monitors */}
            {[210, 990].map((dx, i) => (
              <g key={i} transform={`translate(${dx}, 145)`}>
                <rect x={-48} y={-55} width={96} height={58} rx={6} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
                <line x1={-32} y1={-38} x2={24} y2={-38} stroke={PMP_THEME.emerald} strokeWidth={4} />
                <line x1={-32} y1={-22} x2={12} y2={-22} stroke="#38BDF8" strokeWidth={3} />
                <circle cx={0} cy={22} r={14} fill="#FDE68A" />
                <path d="M -18 58 L -12 36 H 12 L 18 58 Z" fill={PMP_THEME.emeraldDeep} />
              </g>
            ))}

            {/* 3 Interlocking Sprint Gears */}
            {[
              { x: 430, rot: rot1, lbl: 'Sprint 1', c: PMP_THEME.emerald },
              { x: 600, rot: rot2, lbl: 'Sprint 2', c: PMP_THEME.gold },
              { x: 770, rot: rot1, lbl: 'Sprint 3', c: '#38BDF8' },
            ].map((g, idx) => (
              <g key={idx}>
                <g transform={`translate(${g.x}, 145) rotate(${g.rot})`}>
                  <circle cx={0} cy={0} r={48} fill="#0F172A" stroke={g.c} strokeWidth={9} strokeDasharray="16,8" />
                  <circle cx={0} cy={0} r={24} fill="#0B1320" />
                </g>
                <text x={g.x} y={150} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
                  {g.lbl}
                </text>
                {/* Live Data Cables streaming down to Predictive Hardware */}
                <line
                  x1={g.x}
                  y1={202}
                  x2={g.x}
                  y2={275}
                  stroke={PMP_THEME.gold}
                  strokeWidth={4}
                  strokeDasharray="8,5"
                  strokeDashoffset={dataFlow}
                />
              </g>
            ))}
          </g>

          {/* ================= BOTTOM LAYER: PREDICTIVE HARDWARE FOUNDATION ================= */}
          <g opacity={baseEnter}>
            {/* Industrial Hardware Chassis & Crane */}
            <rect x={140} y={275} width={920} height={115} rx={10} fill="#1E293B" stroke="#38BDF8" strokeWidth={3.5} />
            {/* Hardware Server/Equipment Modules */}
            {[190, 350, 810, 950].map((mx, i) => (
              <g key={i} transform={`translate(${mx}, 295)`}>
                <rect width={60} height={72} rx={4} fill="#0F172A" stroke="#38BDF8" strokeWidth={2} />
                <circle cx={30} cy={22} r={6} fill={PMP_THEME.emerald} />
                <line x1={14} y1={44} x2={46} y2={44} stroke="#475569" strokeWidth={3} />
                <line x1={14} y1={56} x2={46} y2={56} stroke="#475569" strokeWidth={3} />
              </g>
            ))}

            <text x={600} y={326} textAnchor="middle" fill="#38BDF8" fontSize={22} fontWeight={800} fontFamily={IBM_ARABIC}>
              القاعدة التنبؤية (Predictive): توريد العتاد والبنية التحتية
            </text>
            <text x={600} y={358} textAnchor="middle" fill="#CBD5E1" fontSize={15} fontFamily={IBM_MONO}>
              FIXED SCHEDULE &amp; BUDGET // SEQUENTIAL MILESTONES
            </text>
          </g>

          {/* Bottom Summary */}
          <text x={600} y={435} textAnchor="middle" fill={PMP_THEME.gold} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            أفضل ما في العالمين: ثبات هندسي في التأسيس + مرونة رشيقة في البرمجيات وتجربة المستخدم!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
