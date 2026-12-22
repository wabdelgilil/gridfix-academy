import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch04OutputVsOutcome: React.FC = () => {
  const frame = useCurrentFrame();
  // Walk & waiting-time drop happens right at 92.4s (~frame 385 in scene)
  const peopleWalk = interpolate(frame, [385, 595], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const waitMins = Math.round(interpolate(peopleWalk, [0, 1], [120, 10]));

  return (
    <ExecutiveBoardFrame
      title="الفرق الحاسم: المخرج (Output) مقابل الأثر الفعلي (Outcome)"
      statusLabel="OUTPUT vs OUTCOME"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 1.1 // 04 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#334155" strokeWidth={4} />

          {/* LEFT: OUTPUT ONLY (LOCKED BUILDING + UNUSED APP) */}
          <rect x={180} y={135} width={210} height={240} fill="#1E293B" stroke="#94A3B8" strokeWidth={3} />
          <rect x={250} y={265} width={70} height={110} fill="#0F172A" stroke="#64748B" strokeWidth={2.5} />
          <circle cx={285} cy={320} r={14} fill="#EF4444" />
          <CartoonCharacter x={110} y={310} scale={0.95} role="stakeholder" mood="worried" facing="left" />
          <CartoonSpeechBubble x={125} y={155} w={180} text="مجرد طوب وكود مغلق!" color="#DC2626" bg="#FEF2F2" />
          <text x={285} y={422} textAnchor="middle" fill="#EF4444" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            مخرج فقط (Output = 0 استخدام)
          </text>

          <line x1={595} y1={45} x2={595} y2={375} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* RIGHT: REAL OUTCOME (PATIENTS ENTERING + WAIT TIME DROPS 120m -> 10m!) */}
          <rect x={810} y={135} width={210} height={240} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
          <rect x={880} y={265} width={70} height={110} fill="#FDE68A" stroke={PMP_THEME.gold} strokeWidth={3} />

          {/* Wait-Time Reduction Clock Badge */}
          <g transform="translate(915, 82)">
            <rect x={-125} y={-24} width={250} height={44} rx={22} fill={peopleWalk > 0.5 ? PMP_THEME.emeraldDeep : '#1E293B'} stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={0} y={5} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC}>
              انتظار المريض: {waitMins} دقيقة
            </text>
          </g>

          <CartoonCharacter
            x={interpolate(peopleWalk, [0, 1], [670, 845])}
            y={312}
            scale={0.9}
            role="stakeholder"
            mood="happy"
            facing="right"
            holding="tablet"
          />
          <CartoonCharacter
            x={interpolate(peopleWalk, [0, 1], [740, 895])}
            y={312}
            scale={0.9}
            role="dev"
            mood="happy"
            facing="right"
          />
          <text x={900} y={422} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            نتيجة حقيقية (Outcome): استخدام فعلي + تقليل الانتظار!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
