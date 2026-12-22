import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03CrashVsFast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 26, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="ضغط الجدول الزمني: Crashing مقابل Fast Tracking"
      statusLabel="SCHEDULE COMPRESSION"
      statusColor={PMP_THEME.goldBright}
      sheetLabel="PMP 4.1 // 03 / 04"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* LEFT: CRASHING (ADD MORE WORKERS & BUDGET) */}
          <g opacity={leftEnter}>
            <text x={300} y={55} textAnchor="middle" fill={PMP_THEME.gold} fontSize={22} fontWeight={900} fontFamily={IBM_ARABIC}>
              1. التكثيف (Crashing): موارد إضافية = تكلفة أعلى
            </text>
            {/* Compressed Bar */}
            <rect x={95} y={100} width={410} height={34} rx={6} fill="#334155" stroke="#64748B" strokeDasharray="6,4" />
            <rect x={95} y={100} width={220} height={34} rx={6} fill={PMP_THEME.gold} />
            <text x={205} y={122} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
              6d → 3d (+$$$)
            </text>

            {/* 3 Workers Swarming One Task */}
            <CartoonCharacter x={150} y={285} scale={0.9} role="worker" mood="focused" facing="right" holding="wrench" />
            <CartoonCharacter x={265} y={285} scale={0.9} role="worker" mood="focused" facing="right" holding="wrench" />
            <CartoonCharacter x={380} y={285} scale={0.9} role="dev" mood="happy" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={445} y={175} w={155} text="+$$$ مقابل السرعة" color="#92400E" bg="#FEF3C7" />

            <text x={300} y={418} textAnchor="middle" fill="#FDE68A" fontSize={16} fontWeight={700} fontFamily={IBM_ARABIC}>
              تضيف عمالة أو ساعات إضافية — المخاطر منخفضة لكن التكلفة ترتفع!
            </text>
          </g>

          <line x1={595} y1={45} x2={595} y2={390} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* RIGHT: FAST TRACKING (PARALLEL OVERLAP = REWORK RISK) */}
          <g opacity={rightEnter}>
            <text x={900} y={55} textAnchor="middle" fill="#38BDF8" fontSize={22} fontWeight={900} fontFamily={IBM_ARABIC}>
              2. المسار السريع (Fast Tracking): تنفيذ متوازٍ = مخاطر إعادة العمل
            </text>

            {/* Overlapping Parallel Bars */}
            <rect x={685} y={95} width={220} height={32} rx={6} fill="#0284C7" />
            <text x={795} y={116} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={800} fontFamily={IBM_ARABIC}>
              التصميم (Design)
            </text>

            <rect x={785} y={138} width={235} height={32} rx={6} fill={PMP_THEME.emerald} />
            <text x={902} y={159} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={800} fontFamily={IBM_ARABIC}>
              البناء (يبدأ قبل اكتمال التصميم!)
            </text>

            {/* Overlap Danger Zone */}
            <rect x={785} y={90} width={120} height={85} fill="rgba(239, 68, 68, 0.16)" stroke="#EF4444" strokeWidth={2} strokeDasharray="4,4" />

            <CartoonCharacter x={755} y={295} scale={0.92} role="dev" mood="worried" facing="right" holding="tablet" />
            <CartoonCharacter x={1025} y={295} scale={0.92} role="worker" mood="worried" facing="left" holding="wrench" />
            <CartoonSpeechBubble x={890} y={205} w={180} text="تعديل التصميم = إعادة بناء!" color="#DC2626" bg="#FEF2F2" />

            <text x={900} y={418} textAnchor="middle" fill="#FCA5A5" fontSize={16} fontWeight={700} fontFamily={IBM_ARABIC}>
              تكلفة إضافية شبه صفرية — لكن مخاطر إعادة العمل (Rework) مرتفعة!
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
