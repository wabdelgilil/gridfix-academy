import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04ExecVsMc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const siteEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const droneHoverY = Math.sin(frame * 0.12) * 8;
  const beamTilt = interpolate(frame, [20, 90, 150], [0, -8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const isDeviating = frame > 55 && frame < 135;
  const signalDash = -(frame * 2.5) % 24;

  return (
    <PmpDossierSheet
      title="التنفيذ (Executing) مقابل المراقبة والتحكم (M&C)"
      sectionTag="EXECUTION & CONTROL"
      sheetLabel="PMP 1.3 // 04 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Ground Line */}
          <rect x={40} y={385} width={1120} height={14} rx={4} fill={PMP_THEME.emeraldDeep} />

          {/* ================= LEFT / CENTER: LIVE CONSTRUCTION EXECUTION ================= */}
          <g opacity={siteEnter}>
            {/* Tower Crane */}
            <rect x={125} y={70} width={22} height={315} fill="#D97706" />
            <rect x={90} y={70} width={340} height={16} fill="#D97706" />
            <rect x={92} y={78} width={28} height={24} fill="#78350F" />

            {/* Crane Cable + Lifting Steel Beam */}
            <g transform="translate(335, 86)">
              <line x1={0} y1={0} x2={0} y2={88} stroke="#475569" strokeWidth={3.5} />
              <g transform={`translate(0, 88) rotate(${beamTilt})`}>
                <rect x={-68} y={0} width={136} height={22} rx={3} fill={isDeviating ? '#DC2626' : PMP_THEME.emeraldDeep} stroke="#0F172A" strokeWidth={2} />
                <text x={0} y={16} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight={800} fontFamily={IBM_MONO}>
                  {isDeviating ? 'DEVIATION!' : 'ON TARGET ✓'}
                </text>
              </g>
            </g>

            {/* Rising Building */}
            <rect x={245} y={245} width={210} height={140} fill="#047857" stroke="#064E3B" strokeWidth={3} />
            <rect x={275} y={272} width={36} height={42} rx={3} fill="#BAE6FD" />
            <rect x={332} y={272} width={36} height={42} rx={3} fill="#BAE6FD" />
            <rect x={389} y={272} width={36} height={42} rx={3} fill="#BAE6FD" />

            {/* 2 Detailed Construction Workers */}
            <CartoonCharacter x={190} y={322} scale={0.95} role="worker" mood="focused" facing="right" holding="wrench" />
            <CartoonCharacter x={505} y={322} scale={0.95} role="worker" mood="happy" facing="left" holding="clipboard" />

            <text x={300} y={432} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              3. التنفيذ (Executing): بناء المخرجات على أرض الواقع
            </text>
          </g>

          {/* ================= TOP / RIGHT: MONITORING DRONE + PM CORRECTIVE CONTROL ================= */}
          <g opacity={siteEnter}>
            {/* Hovering Inspection Drone */}
            <g transform={`translate(585, ${135 + droneHoverY})`}>
              <polygon
                points="-18,12 -185,55 -185,85"
                fill={isDeviating ? 'rgba(220, 38, 38, 0.22)' : 'rgba(16, 185, 129, 0.22)'}
              />
              <rect x={-34} y={-12} width={68} height={22} rx={10} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.5} />
              <circle cx={0} cy={0} r={6} fill={isDeviating ? '#EF4444' : '#10B981'} />
              <line x1={-48} y1={-16} x2={-18} y2={-16} stroke="#38BDF8" strokeWidth={3} strokeLinecap="round" />
              <line x1={18} y1={-16} x2={48} y2={-16} stroke="#38BDF8" strokeWidth={3} strokeLinecap="round" />
            </g>

            {/* Telemetry Link */}
            <path
              d="M 635 140 Q 765 140, 825 225"
              fill="none"
              stroke="#0284C7"
              strokeWidth={3}
              strokeDasharray="8,6"
              strokeDashoffset={signalDash}
            />

            {/* PM Engineer holding Tablet */}
            <CartoonCharacter
              x={855}
              y={320}
              scale={1.08}
              role="pm"
              mood={isDeviating ? 'worried' : 'happy'}
              facing="left"
              holding="tablet"
            />
            <CartoonSpeechBubble
              x={855}
              y={205}
              w={195}
              text={isDeviating ? 'رصدت انحرافاً! صحّح!' : 'العمل مطابق للخطة ✓'}
              color={isDeviating ? '#DC2626' : PMP_THEME.emeraldDeep}
              bg={isDeviating ? '#FEF2F2' : '#ECFDF5'}
            />

            {/* Control Monitor */}
            <rect x={955} y={185} width={205} height={135} rx={8} fill="#0F172A" stroke="#0284C7" strokeWidth={3} />
            <text x={1057} y={214} textAnchor="middle" fill="#38BDF8" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              M&amp;C TELEMETRY
            </text>
            <text x={1057} y={250} textAnchor="middle" fill={isDeviating ? '#EF4444' : '#10B981'} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              {isDeviating ? 'رصد انحراف! ⚠' : 'الأداء مطابق ✓'}
            </text>
            <text x={1057} y={284} textAnchor="middle" fill={PMP_THEME.gold} fontSize={14} fontWeight={700} fontFamily={IBM_ARABIC}>
              {isDeviating ? 'إرسال إجراء تصحيحي ↺' : 'استمرار المراقبة'}
            </text>

            {isDeviating && (
              <path
                d="M 810 315 Q 640 365, 440 245"
                fill="none"
                stroke="#DC2626"
                strokeWidth={3.5}
                strokeDasharray="10,6"
                strokeDashoffset={signalDash}
              />
            )}

            <text x={900} y={432} textAnchor="middle" fill="#0369A1" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              4. المراقبة والتحكم: قياس الأداء وإصلاح الانحراف فوراً
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
