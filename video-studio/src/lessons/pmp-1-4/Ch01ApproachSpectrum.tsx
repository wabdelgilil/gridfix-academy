import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01ApproachSpectrum: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const z1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const z2 = spring({ frame: frame - 26, fps, config: SPRING_CRISP });
  const z3 = spring({ frame: frame - 44, fps, config: SPRING_CRISP });
  const sliderX = interpolate(frame, [25, 240], [160, 1040], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const armAngle = Math.sin(frame * 0.1) * 14;
  const boatBob = Math.sin(frame * 0.14) * 5;
  const waveShift = -(frame * 2.2) % 60;

  return (
    <ExecutiveBoardFrame
      title="اختيار النهج حسب عدم اليقين: تنبؤي ↔ هجين ↔ رشيق"
      statusLabel="UNCERTAINTY SPECTRUM"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 1.4 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Continuous Horizon Ground */}
          <line x1={40} y1={340} x2={1160} y2={340} stroke="#334155" strokeWidth={3} />

          {/* ================= REALM 1 (LEFT): PREDICTIVE — STEEL BRIDGE BUILD ================= */}
          <g opacity={z1} transform="translate(200, 0)">
            {/* Sun (Clear Sky = Clear Scope) */}
            <circle cx={-105} cy={78} r={24} fill={PMP_THEME.gold} opacity={0.85} />
            {/* Steel Truss Bridge */}
            <path d="M -150 265 L -75 185 L 0 265 L 75 185 L 150 265" fill="none" stroke="#38BDF8" strokeWidth={5} strokeLinejoin="round" />
            <line x1={-155} y1={265} x2={155} y2={265} stroke="#38BDF8" strokeWidth={7} strokeLinecap="round" />
            <rect x={-145} y={265} width={22} height={75} fill="#1E293B" stroke="#38BDF8" strokeWidth={2} />
            <rect x={123} y={265} width={22} height={75} fill="#1E293B" stroke="#38BDF8" strokeWidth={2} />
            {/* Engineer holding exact Blueprint */}
            <circle cx={-20} cy={222} r={14} fill="#FDE68A" />
            <path d="M -34 218 H -6 L -10 208 H -30 Z" fill={PMP_THEME.gold} />
            <path d="M -34 264 L -28 236 H -12 L -6 264 Z" fill="#0284C7" />
            <rect x={0} y={232} width={34} height={24} rx={2} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />

            <text x={0} y={306} textAnchor="middle" fill="#38BDF8" fontSize={21} fontWeight={800} fontFamily={IBM_ARABIC}>
              تنبؤي (Predictive)
            </text>
            <text x={0} y={328} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontFamily={IBM_ARABIC}>
              سماء صافية ← نطاق ثابت ومستقر
            </text>
          </g>

          {/* ================= REALM 2 (CENTER): HYBRID — ROBOTIC ARM + LIVE SCREEN ================= */}
          <g opacity={z2} transform="translate(600, 0)">
            {/* Heavy Fixed Steel Base */}
            <rect x={-95} y={255} width={190} height={85} rx={6} fill="#1E293B" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={0} y={285} textAnchor="middle" fill={PMP_THEME.gold} fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
              FIXED HARDWARE
            </text>
            {/* Moving Robotic Arm */}
            <g transform={`translate(-35, 255) rotate(${armAngle})`}>
              <line x1={0} y1={0} x2={0} y2={-78} stroke={PMP_THEME.gold} strokeWidth={10} strokeLinecap="round" />
              <circle cx={0} cy={-78} r={10} fill={PMP_THEME.emerald} />
              <line x1={0} y1={-78} x2={52} y2={-105} stroke={PMP_THEME.emerald} strokeWidth={8} strokeLinecap="round" />
            </g>
            {/* Agile Software Loop Hologram */}
            <circle cx={58} cy={175} r={34} fill="rgba(16, 185, 129, 0.16)" stroke={PMP_THEME.emerald} strokeWidth={3} strokeDasharray="10,6" />
            <text x={58} y={180} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={12} fontWeight={800} fontFamily={IBM_MONO}>
              SPRINT
            </text>

            <text x={0} y={306} textAnchor="middle" fill={PMP_THEME.gold} fontSize={21} fontWeight={800} fontFamily={IBM_ARABIC}>
              هجين (Hybrid)
            </text>
            <text x={0} y={328} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontFamily={IBM_ARABIC}>
              عتاد ثابت + برمجيات تتطور تدريجياً
            </text>
          </g>

          {/* ================= REALM 3 (RIGHT): AGILE — SPEEDBOAT NAVIGATING WAVES ================= */}
          <g opacity={z3} transform="translate(1000, 0)">
            {/* Dynamic Ocean Waves */}
            <path
              d={`M ${-160 + waveShift * 0.3} 252 Q -120 238, -80 252 T 0 252 T 80 252 T 160 252`}
              fill="none"
              stroke={PMP_THEME.emerald}
              strokeWidth={4}
            />
            {/* Agile Speedboat */}
            <g transform={`translate(-10, ${225 + boatBob})`}>
              <polygon points="-58,16 66,16 46,38 -42,38" fill={PMP_THEME.emerald} />
              <polygon points="-15,16 15,-28 24,16" fill="#A7F3D0" />
              {/* Explorer with Compass */}
              <circle cx={-26} cy={-4} r={11} fill="#FDE68A" />
              <rect x={-35} y={7} width={18} height={11} fill="#0F172A" />
            </g>
            {/* Target Buoy shifting */}
            <circle cx={105} cy={205} r={14} fill="rgba(245, 158, 11, 0.25)" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={105} y={209} textAnchor="middle" fill={PMP_THEME.gold} fontSize={11} fontWeight={900} fontFamily={IBM_MONO}>
              MVP
            </text>

            <text x={0} y={306} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={21} fontWeight={800} fontFamily={IBM_ARABIC}>
              رشيق (Agile)
            </text>
            <text x={0} y={328} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontFamily={IBM_ARABIC}>
              أمواج متغيرة ← تكيف وتسليم سريع
            </text>
          </g>

          {/* ================= BOTTOM UNCERTAINTY METER BAR ================= */}
          <defs>
            <linearGradient id="specGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor={PMP_THEME.gold} />
              <stop offset="100%" stopColor={PMP_THEME.emerald} />
            </linearGradient>
          </defs>
          <rect x={120} y={388} width={960} height={12} rx={6} fill="url(#specGrad)" />
          <circle cx={sliderX} cy={394} r={15} fill={PMP_THEME.gold} stroke="#FFFFFF" strokeWidth={3} />
          <text x={120} y={435} textAnchor="start" fill="#38BDF8" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            عدم يقين منخفض (وضوح تام)
          </text>
          <text x={1080} y={435} textAnchor="end" fill={PMP_THEME.emerald} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            عدم يقين مرتفع (تغيير مستمر)
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
