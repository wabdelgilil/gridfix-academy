import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01CpmNetwork: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const pathGlow = interpolate(frame, [45, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="طريقة المسار الحرج (CPM) — أطول مسار يحدد مدة المشروع"
      statusLabel="CRITICAL PATH METHOD"
      statusColor={PMP_THEME.crimson}
      sheetLabel="PMP 4.1 // 01 / 04"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* Connections */}
          {/* Critical Path: A -> B -> D -> F */}
          <path
            d="M 240 215 H 410 M 550 215 H 710 M 850 215 H 1000"
            fill="none"
            stroke="#EF4444"
            strokeWidth={5}
            strokeDasharray="1000"
            strokeDashoffset={1000 * (1 - pathGlow)}
          />
          {/* Non-Critical Path: A -> C -> E -> F */}
          <path d="M 240 235 L 410 335 M 550 335 H 710 M 850 335 L 1000 235" fill="none" stroke="#38BDF8" strokeWidth={3} strokeDasharray="6,4" />

          {/* Critical Nodes (Float = 0) */}
          {[
            { x: 170, y: 215, id: 'A', d: '4 أيام', es: '0→4' },
            { x: 480, y: 215, id: 'B', d: '6 أيام', es: '4→10' },
            { x: 780, y: 215, id: 'D', d: '5 أيام', es: '10→15' },
            { x: 1065, y: 215, id: 'F', d: '3 أيام', es: '15→18' },
          ].map((n) => (
            <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
              <rect x={-70} y={-44} width={140} height={88} rx={10} fill="#1E293B" stroke="#EF4444" strokeWidth={3.5} />
              <text x={0} y={-12} textAnchor="middle" fill="#EF4444" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
                Task {n.id} ({n.d})
              </text>
              <text x={0} y={14} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontFamily={IBM_MONO}>
                ES→EF: {n.es}
              </text>
              <text x={0} y={34} textAnchor="middle" fill="#FCA5A5" fontSize={12} fontWeight={800} fontFamily={IBM_MONO}>
                FLOAT = 0
              </text>
            </g>
          ))}

          {/* Non-Critical Nodes (Float = 4) */}
          {[
            { x: 480, y: 335, id: 'C', d: '3 أيام' },
            { x: 780, y: 335, id: 'E', d: '4 أيام' },
          ].map((n) => (
            <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
              <rect x={-70} y={-36} width={140} height={72} rx={8} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.5} />
              <text x={0} y={-4} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                Task {n.id} ({n.d})
              </text>
              <text x={0} y={22} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={12} fontWeight={800} fontFamily={IBM_MONO}>
                FLOAT = +4 DAYS
              </text>
            </g>
          ))}

          {/* PM & Path Totals */}
          <CartoonCharacter x={125} y={95} scale={0.78} role="pm" mood="focused" facing="right" holding="clipboard" />
          <rect x={225} y={42} width={350} height={46} rx={8} fill="rgba(239, 68, 68, 0.16)" stroke="#EF4444" strokeWidth={2} />
          <text x={400} y={71} textAnchor="middle" fill="#FCA5A5" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
            المسار الحرج (A→B→D→F) = 18 يوماً (الأطول!)
          </text>

          <rect x={630} y={42} width={360} height={46} rx={8} fill="rgba(56, 189, 248, 0.14)" stroke="#38BDF8" strokeWidth={2} />
          <text x={810} y={71} textAnchor="middle" fill="#7DD3FC" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
            المسار الموازي (A→C→E→F) = 14 يوماً
          </text>

          <text x={600} y={442} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            أي تأخير ليوم واحد على المسار الحرج يؤخر المشروع كله — لأن التعويم (Float) يساوي صفراً!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
