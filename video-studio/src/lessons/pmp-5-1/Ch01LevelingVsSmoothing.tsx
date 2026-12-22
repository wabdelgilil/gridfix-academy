import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01LevelingVsSmoothing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const levelAnim = interpolate(frame, [40, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="تسوية الموارد (Leveling) مقابل تنعيم الموارد (Smoothing)"
      statusLabel="RESOURCE OPTIMIZATION"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 5.1 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* LEFT: RESOURCE LEVELING (EXTENDS CRITICAL PATH) */}
          <text x={295} y={55} textAnchor="middle" fill={PMP_THEME.gold} fontSize={21} fontWeight={900} fontFamily={IBM_ARABIC}>
            1. التسوية (Resource Leveling)
          </text>
          <line x1={80} y1={285} x2={520} y2={285} stroke="#475569" strokeWidth={3} />
          {/* Max Capacity Line (8h) */}
          <line x1={80} y1={185} x2={520} y2={185} stroke="#EF4444" strokeWidth={2.5} strokeDasharray="6,4" />
          <text x={115} y={175} fill="#EF4444" fontSize={12} fontWeight={800} fontFamily={IBM_MONO}>
            MAX 8h/DAY
          </text>
          {/* Histogram Bars flattening outward (extending schedule!) */}
          <rect x={120} y={285 - 95} width={65} height={95} fill="#38BDF8" />
          <rect x={200} y={285 - (170 - 75 * levelAnim)} width={65} height={170 - 75 * levelAnim} fill={levelAnim > 0.5 ? PMP_THEME.gold : '#EF4444'} />
          <rect x={280} y={285 - 95} width={65} height={95} fill="#38BDF8" />
          <rect x={360} y={285 - 90 * levelAnim} width={65} height={90 * levelAnim} fill={PMP_THEME.gold} />
          <text x={295} y={320} textAnchor="middle" fill="#FCA5A5" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            قد يؤخر المسار الحرج وتاريخ التسليم!
          </text>
          <CartoonCharacter x={475} y={235} scale={0.78} role="worker" mood={levelAnim > 0.5 ? 'happy' : 'worried'} facing="left" holding="wrench" />

          <line x1={595} y1={45} x2={595} y2={380} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* RIGHT: RESOURCE SMOOTHING (WITHIN FLOAT ONLY - DEADLINE SAFE) */}
          <text x={900} y={55} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={21} fontWeight={900} fontFamily={IBM_ARABIC}>
            2. التنعيم (Resource Smoothing)
          </text>
          <line x1={670} y1={285} x2={1120} y2={285} stroke="#475569" strokeWidth={3} />
          <line x1={670} y1={185} x2={1120} y2={185} stroke={PMP_THEME.emerald} strokeWidth={2.5} strokeDasharray="6,4" />
          {/* Fixed End Line */}
          <line x1={980} y1={105} x2={980} y2={295} stroke={PMP_THEME.emerald} strokeWidth={4} />
          <text x={980} y={95} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
            FIXED DEADLINE ✓
          </text>
          <rect x={710} y={205} width={65} height={80} fill={PMP_THEME.emerald} />
          <rect x={790} y={285 - (125 - 30 * levelAnim)} width={65} height={125 - 30 * levelAnim} fill={PMP_THEME.emerald} />
          <rect x={870} y={285 - (65 + 30 * levelAnim)} width={65} height={65 + 30 * levelAnim} fill="#38BDF8" />
          <text x={895} y={320} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            يتحرك داخل التعويم (Float) فقط — الموعد ثابت!
          </text>
          <CartoonCharacter x={1060} y={235} scale={0.78} role="pm" mood="happy" facing="left" holding="clipboard" />
          <CartoonSpeechBubble x={900} y={395} w={420} text="الخلاصة: Leveling يمدد الجدول، أما Smoothing فيحافظ على الموعد!" color="#064E3B" bg="#ECFDF5" />
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
