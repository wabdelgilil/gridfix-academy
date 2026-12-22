import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01Clock240: React.FC = () => {
  const frame = useCurrentFrame();
  const handAngle = (frame * 6) % 360;
  const runnerX = interpolate(frame, [15, 290], [60, 920], { extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="إدارة الـ 240 دقيقة: 3 جولات واستراحتا شحن طاقة"
      statusLabel="180 Qs • 240 MIN"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 0.4 // 01"
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px 44px', justifyContent: 'center', gap: 24 }}>
        <svg viewBox="0 0 1000 320" style={{ width: '100%', height: 320, direction: 'ltr' }}>
          {/* 3 Exam Blocks + 2 Coffee Break Stations */}
          <rect x="60" y="130" width="240" height="84" rx="8" fill="#064E3B" stroke="#10B981" strokeWidth="3" />
          <text x="180" y="166" textAnchor="middle" fill="#FFF" fontSize="20" fontWeight="bold">Q1 – Q60</text>
          <text x="180" y="196" textAnchor="middle" fill="#A7F3D0" fontSize="15">~75 دقيقة</text>

          {/* Break 1 */}
          <circle cx="345" cy="172" r="32" fill="#78350F" stroke="#F59E0B" strokeWidth="3" />
          <text x="345" y="178" textAnchor="middle" fill="#FEF3C7" fontSize="22">☕</text>
          <text x="345" y="226" textAnchor="middle" fill="#F59E0B" fontSize="14" fontWeight="bold">10m Break</text>

          <rect x="390" y="130" width="240" height="84" rx="8" fill="#064E3B" stroke="#10B981" strokeWidth="3" />
          <text x="510" y="166" textAnchor="middle" fill="#FFF" fontSize="20" fontWeight="bold">Q61 – Q120</text>
          <text x="510" y="196" textAnchor="middle" fill="#A7F3D0" fontSize="15">~75 دقيقة</text>

          {/* Break 2 */}
          <circle cx="675" cy="172" r="32" fill="#78350F" stroke="#F59E0B" strokeWidth="3" />
          <text x="675" y="178" textAnchor="middle" fill="#FEF3C7" fontSize="22">☕</text>
          <text x="675" y="226" textAnchor="middle" fill="#F59E0B" fontSize="14" fontWeight="bold">10m Break</text>

          <rect x="720" y="130" width="240" height="84" rx="8" fill="#064E3B" stroke="#10B981" strokeWidth="3" />
          <text x="840" y="166" textAnchor="middle" fill="#FFF" fontSize="20" fontWeight="bold">Q121 – Q180</text>
          <text x="840" y="196" textAnchor="middle" fill="#A7F3D0" fontSize="15">~80 دقيقة</text>

          {/* Moving Stopwatch Runner above Track */}
          <g transform={`translate(${runnerX}, 68)`}>
            <circle cx="0" cy="0" r="34" fill="#1E293B" stroke="#F59E0B" strokeWidth="4" />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-24"
              stroke="#10B981"
              strokeWidth="4"
              transform={`rotate(${handAngle})`}
            />
            <circle cx="0" cy="0" r="4" fill="#F59E0B" />
          </g>
        </svg>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, fontFamily: IBM_MONO, fontSize: 22, fontWeight: 700 }}>
          <span style={{ color: PMP_THEME.goldBright }}>⏱️ 80 Seconds / Question</span>
          <span style={{ color: PMP_THEME.emerald }}>• 170 Scored + 10 Pretest</span>
        </div>
      </div>
    </ExecutiveBoardFrame>
  );
};
