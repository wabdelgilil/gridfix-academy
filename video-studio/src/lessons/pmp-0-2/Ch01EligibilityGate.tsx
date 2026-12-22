import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01EligibilityGate: React.FC = () => {
  const frame = useCurrentFrame();

  const batteryCharge = interpolate(frame, [20, 140], [0, 100], { extrapolateRight: 'clamp' });
  const gateAngle = interpolate(frame, [150, 220], [0, -78], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const laneHighlight = frame < 140 ? 0 : 1;

  return (
    <ExecutiveBoardFrame
      title="بوابة دخول امتحان PMP — مسارا الخبرة والتدريب"
      statusLabel="ELIGIBILITY GATE"
      statusColor={gateAngle < -30 ? PMP_THEME.emerald : PMP_THEME.goldBright}
      sheetLabel="PMP 0.2 // 01"
    >
      <div style={{ flex: 1, display: 'flex', padding: '24px 40px', gap: 32, alignItems: 'center' }}>
        {/* Left: Illustrated Security Gate + Dual Lanes + 35h Battery */}
        <svg viewBox="0 0 680 420" style={{ flex: 1.4, height: 420, direction: 'ltr' }}>
          {/* Ground & Two Lanes */}
          <rect x="20" y="70" width="420" height="110" fill="rgba(16,185,129,0.10)" stroke="#10B981" strokeWidth="2" />
          <rect x="20" y="215" width="420" height="110" fill="rgba(245,158,11,0.10)" stroke="#F59E0B" strokeWidth="2" />

          {/* Lane A: University Cap + 36 Months */}
          <g transform="translate(50, 95)">
            <polygon points="35,10 70,24 35,38 0,24" fill="#10B981" />
            <rect x="18" y="32" width="34" height="16" fill="#064E3B" />
            <text x="95" y="26" fill="#F8FAFC" fontSize="20" fontWeight="bold">
              بكالوريوس فأعلى ← 36 شهراً خبرة
            </text>
            <text x="95" y="52" fill="#94A3B8" fontSize="15">
              3 سنوات من قيادة وتوجيه المشاريع
            </text>
          </g>

          {/* Lane B: Diploma + 60 Months */}
          <g transform="translate(50, 240)">
            <rect x="10" y="10" width="50" height="36" rx="4" fill="#F59E0B" />
            <line x1="20" y1="22" x2="50" y2="22" stroke="#0F172A" strokeWidth="3" />
            <line x1="20" y1="32" x2="42" y2="32" stroke="#0F172A" strokeWidth="3" />
            <text x="95" y="26" fill="#F8FAFC" fontSize="20" fontWeight="bold">
              بدون شهادة جامعية ← 60 شهراً خبرة
            </text>
            <text x="95" y="52" fill="#94A3B8" fontSize="15">
              5 سنوات من قيادة المشاريع الموثقة
            </text>
          </g>

          {/* Toll Barrier Gate Arm */}
          <rect x="460" y="275" width="32" height="80" fill="#334155" stroke="#64748B" strokeWidth="2" />
          <g transform={`translate(476, 285) rotate(${gateAngle})`}>
            <rect x="-6" y="-205" width="12" height="205" fill={laneHighlight ? '#10B981' : '#EF4444'} />
          </g>
          <circle cx="476" cy="285" r="10" fill="#F59E0B" />

          {/* Green Exam Pass Portal on Right */}
          <rect
            x="530"
            y="105"
            width="125"
            height="210"
            fill={laneHighlight ? 'rgba(16,185,129,0.2)' : 'rgba(148,163,184,0.08)'}
            stroke={laneHighlight ? '#10B981' : '#475569'}
            strokeWidth="3"
          />
          <text x="592" y="205" textAnchor="middle" fill="#F8FAFC" fontSize="20" fontWeight="bold">
            بوابة
          </text>
          <text x="592" y="235" textAnchor="middle" fill="#10B981" fontSize="20" fontWeight="bold">
            PMP
          </text>
        </svg>

        {/* Right: 35 Contact Hours Charging Battery */}
        <div
          style={{
            flex: 0.7,
            border: `2px solid ${PMP_THEME.emerald}`,
            backgroundColor: PMP_THEME.warRoomPanel,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 800, color: PMP_THEME.goldBright }}>
            شرط إلزامي للمسارين
          </div>
          <svg viewBox="0 0 140 200" style={{ width: 140, height: 190, direction: 'ltr' }}>
            <rect x="48" y="8" width="44" height="14" fill="#94A3B8" />
            <rect x="24" y="22" width="92" height="165" rx="8" fill="#0F172A" stroke="#10B981" strokeWidth="4" />
            <rect
              x="32"
              y={179 - (batteryCharge / 100) * 149}
              width="76"
              height={(batteryCharge / 100) * 149}
              fill={batteryCharge >= 99 ? '#10B981' : '#F59E0B'}
            />
          </svg>
          <div style={{ fontFamily: IBM_MONO, fontSize: 32, fontWeight: 800, color: PMP_THEME.emerald }}>
            {Math.round((batteryCharge / 100) * 35)} / 35h
          </div>
          <div style={{ fontSize: 16, color: PMP_THEME.warRoomMuted, textAlign: 'center' }}>
            35 ساعة تدريب معتمدة في إدارة المشاريع
          </div>
        </div>
      </div>
    </ExecutiveBoardFrame>
  );
};
