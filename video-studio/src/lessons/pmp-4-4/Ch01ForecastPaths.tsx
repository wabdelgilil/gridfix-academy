import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01ForecastPaths: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [20, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="التنبؤ بالتكلفة النهائية (EAC): 3 مسارات حسب سبب الانحراف"
      statusLabel="FORECASTING EAC / ETC"
      statusColor={PMP_THEME.goldBright}
      sheetLabel="PMP 4.4 // 01 / 04"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Axes */}
          <line x1={120} y1={375} x2={1060} y2={375} stroke="#475569" strokeWidth={3} />
          <line x1={120} y1={55} x2={120} y2={375} stroke="#475569" strokeWidth={3} />
          {/* Data Date (Month 6) */}
          <line x1={490} y1={55} x2={490} y2={375} stroke="#94A3B8" strokeWidth={2.5} strokeDasharray="8,6" />
          <text x={490} y={40} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
            DATA DATE (NOW)
          </text>

          {/* Actual Cost up to Data Date */}
          <path d="M 120 370 Q 300 310, 490 235" fill="none" stroke={PMP_THEME.gold} strokeWidth={6} />
          <circle cx={490} cy={235} r={9} fill={PMP_THEME.gold} />
          <text x={465} y={218} textAnchor="end" fill={PMP_THEME.gold} fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
            AC = $580k
          </text>

          {/* BAC Baseline Reference */}
          <line x1={120} y1={175} x2={1040} y2={175} stroke={PMP_THEME.emerald} strokeWidth={2} strokeDasharray="6,6" />
          <text x={150} y={165} fill={PMP_THEME.emerald} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
            BAC = $1.00M
          </text>

          {/* 3 Forecast Trajectories from Data Date */}
          {/* 1. Typical (CPI continues): BAC / CPI = $1.45M */}
          <path
            d="M 490 235 L 960 75"
            fill="none"
            stroke="#EF4444"
            strokeWidth={5}
            strokeDasharray="600"
            strokeDashoffset={600 * (1 - draw)}
          />
          <text x={975} y={80} fill="#EF4444" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            1. BAC / CPI = $1.45M (انحراف مستمر)
          </text>

          {/* 2. Atypical (One-time glitch): AC + (BAC - EV) = $1.18M */}
          <path
            d="M 490 235 L 960 140"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={4.5}
            strokeDasharray="600"
            strokeDashoffset={600 * (1 - draw)}
          />
          <text x={975} y={145} fill="#38BDF8" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            2. AC + (BAC−EV) = $1.18M (خطأ عارض)
          </text>

          {/* 3. Re-estimate Bottom-Up: AC + New ETC */}
          <path
            d="M 490 235 L 960 205"
            fill="none"
            stroke={PMP_THEME.emerald}
            strokeWidth={4.5}
            strokeDasharray="600"
            strokeDashoffset={600 * (1 - draw)}
          />
          <text x={975} y={210} fill={PMP_THEME.emerald} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            3. AC + ETC الجديد (تقدير جديد من الصفر)
          </text>

          <text x={600} y={432} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            في امتحان PMP: اسأل نفسك هل الانحراف سيستمر (BAC/CPI) أم كان حدثاً عارضاً لن يتكرر؟
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
