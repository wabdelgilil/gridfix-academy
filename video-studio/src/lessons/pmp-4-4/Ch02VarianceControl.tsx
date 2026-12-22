import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02VarianceControl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const c2 = spring({ frame: frame - 28, fps, config: SPRING_CRISP });
  const c3 = spring({ frame: frame - 48, fps, config: SPRING_CRISP });

  // 1. Corrective: lagging path bends back UP to planned line
  const lift = interpolate(frame, [25, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // 2. Preventive: rock falls onto shield and deflects away
  const rockProgress = interpolate((frame % 90) / 90, [0, 1], [0, 1]);
  const rockY = interpolate(rockProgress, [0, 0.55, 1], [55, 155, 210]);
  const rockX = interpolate(rockProgress, [0, 0.55, 1], [600, 600, 710]);
  // 3. Defect repair: wrench tightens & crack turns green
  const fixed = frame > 95;
  const wrenchRock = Math.sin(frame * 0.25) * 14;

  return (
    <PmpDossierSheet
      title="الاستجابة للانحرافات: تصحيحي vs وقائي vs إصلاح عيب"
      sectionTag="CONTROL ACTIONS"
      sheetLabel="PMP 4.4 // 02 / 04"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Stage Dividers */}
          <line x1={400} y1={35} x2={400} y2={430} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6,6" />
          <line x1={800} y1={35} x2={800} y2={430} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6,6" />

          {/* ================= 1. CORRECTIVE ACTION: JACKING LAGGING TRACK BACK TO PLAN ================= */}
          <g opacity={c1}>
            {/* Green Dashed Planned Baseline */}
            <line x1={45} y1={135} x2={365} y2={135} stroke={PMP_THEME.emeraldDeep} strokeWidth={3.5} strokeDasharray="8,5" />
            <text x={205} y={120} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
              PLANNED BASELINE
            </text>

            {/* Lagging Red Path being lifted back up to Green Baseline! */}
            <path
              d={`M 55 215 Q 175 ${225 - lift * 60}, 345 ${235 - lift * 100}`}
              fill="none"
              stroke={lift > 0.85 ? PMP_THEME.emeraldDeep : '#DC2626'}
              strokeWidth={6}
              strokeLinecap="round"
            />
            {/* Hydraulic Jack Lifting Track */}
            <rect x={255} y={240 - lift * 45} width={16} height={45 + lift * 45} fill="#D97706" />
            <rect x={235} y={282} width={56} height={12} rx={3} fill="#0F172A" />

            <CartoonCharacter x={145} y={285} scale={0.95} role="pm" mood="focused" facing="right" holding="clipboard" />

            <text x={200} y={390} textAnchor="middle" fill="#0369A1" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
              1. إجراء تصحيحي (Corrective)
            </text>
            <text x={200} y={418} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={14} fontFamily={IBM_ARABIC}>
              حدث تأخير فعلي ← نعيد المسار للخطة!
            </text>
          </g>

          {/* ================= 2. PREVENTIVE ACTION: SHIELD DEFLECTING FUTURE RISK ================= */}
          <g opacity={c2}>
            {/* Falling Future Risk Rock */}
            <g transform={`translate(${rockX}, ${rockY})`}>
              <polygon points="-18,-10 0,-22 20,-8 14,14 -12,16" fill="#DC2626" stroke="#7F1D1D" strokeWidth={2} />
              <text x={0} y={3} textAnchor="middle" fill="#FFF" fontSize={11} fontWeight={900} fontFamily={IBM_MONO}>
                RISK
              </text>
            </g>

            {/* Steel Protective Shield Umbrella over Project */}
            <path d="M 510 185 Q 600 135, 690 185" fill="none" stroke={PMP_THEME.emeraldDeep} strokeWidth={10} strokeLinecap="round" />
            <line x1={600} y1={160} x2={600} y2={235} stroke={PMP_THEME.emeraldDeep} strokeWidth={5} />

            {/* Safe Protected Track Below */}
            <rect x={515} y={280} width={170} height={18} rx={4} fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} />
            <CartoonCharacter x={545} y={295} scale={0.95} role="dev" mood="happy" facing="right" holding="tablet" />

            <text x={600} y={390} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
              2. إجراء وقائي (Preventive)
            </text>
            <text x={600} y={418} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={14} fontFamily={IBM_ARABIC}>
              نضع الدرع لمنع الخطر قبل أن يضرب!
            </text>
          </g>

          {/* ================= 3. DEFECT REPAIR: FIXING BROKEN MACHINE WITH WRENCH ================= */}
          <g opacity={c3}>
            {/* Workbench + Cracked/Repaired Machine */}
            <rect x={855} y={255} width={135} height={78} rx={8} fill={fixed ? '#ECFDF5' : '#FEF2F2'} stroke={fixed ? PMP_THEME.emeraldDeep : '#DC2626'} strokeWidth={3} />
            {!fixed ? (
              <path d="M 915 265 L 902 292 L 922 302 L 910 325" fill="none" stroke="#DC2626" strokeWidth={4} strokeLinecap="round" />
            ) : (
              <text x={922} y={302} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
                FIXED ✓
              </text>
            )}

            {/* Animated Wrench Turning */}
            <g transform={`translate(935, 225) rotate(${wrenchRock})`}>
              <rect x={-4} y={-32} width={8} height={38} rx={3} fill="#475569" />
              <circle cx={0} cy={-36} r={11} fill="none" stroke="#475569" strokeWidth={5} />
            </g>

            <CartoonCharacter x={1080} y={285} scale={0.95} role="worker" mood={fixed ? 'happy' : 'focused'} facing="left" holding="wrench" />

            <text x={1000} y={390} textAnchor="middle" fill="#B45309" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
              3. إصلاح عيب (Defect Repair)
            </text>
            <text x={1000} y={418} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={14} fontFamily={IBM_ARABIC}>
              مخرج به عطل ملموس ← نصلحه أو نستبدله
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
