import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { PMP_THEME } from '../../design/tokens';

export const Ch03Mountain12Weeks: React.FC = () => {
  const frame = useCurrentFrame();
  const climb = interpolate(frame, [20, 260], [0, 1], { extrapolateRight: 'clamp' });

  const climberX = 110 + climb * 730;
  const climberY = 330 - climb * 235;

  return (
    <ExecutiveBoardFrame
      title="خارطة الصعود نحو شهادة PMP في 12 أسبوعاً"
      statusLabel="12-WEEK ROADMAP"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 0.4 // 03"
    >
      <div style={{ flex: 1, display: 'flex', padding: '20px 44px', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 1000 420" style={{ width: '100%', height: 420, direction: 'ltr' }}>
          {/* Mountain Slope */}
          <polygon points="80,360 880,95 940,360" fill="#1E293B" stroke="#334155" strokeWidth="3" />
          <line x1="80" y1="360" x2="880" y2="95" stroke="#10B981" strokeWidth="5" />

          {/* 4 Camp Milestones along Slope */}
          {[
            { x: 160, y: 333, lbl: 'أسبوع 1–2: الأساسيات' },
            { x: 380, y: 260, lbl: 'أسبوع 3–5: الأفراد 33%' },
            { x: 600, y: 187, lbl: 'أسبوع 6–9: العمليات 41%' },
            { x: 840, y: 108, lbl: 'أسبوع 10–12: الأعمال + محاكي 180' },
          ].map((m) => (
            <g key={m.lbl}>
              <circle cx={m.x} cy={m.y} r="10" fill="#F59E0B" />
              <text x={m.x} y={m.y - 20} textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="bold">
                {m.lbl}
              </text>
            </g>
          ))}

          {/* Summit PMP Flag */}
          <line x1="880" y1="95" x2="880" y2="35" stroke="#FFF" strokeWidth="4" />
          <polygon points="882,36 945,52 882,68" fill="#10B981" />

          {/* Moving Climber Marker */}
          <circle cx={climberX} cy={climberY} r="15" fill="#38BDF8" stroke="#FFF" strokeWidth="3" />
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
