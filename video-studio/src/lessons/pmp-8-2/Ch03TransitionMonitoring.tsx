import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03TransitionMonitoring: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="فترة الانتقال الذكية: متابعة التبني بعد أسبوعين وشهر (39/50 مستخدماً)" statusLabel="HYPERCARE TRACKING" statusColor={PMP_THEME.emerald} sheetLabel="PMP 8.2 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={180} y={295} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />
          <CartoonSpeechBubble x={185} y={125} w={230} text="3 زيارات متابعة رفعت التبني!" color="#065F46" bg="#D1FAE5" />
          <g opacity={enter}>
            <rect x={360} y={105} width={760} height={200} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={740} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>DAY 0 (HANDOVER) → WEEK 2 → MONTH 1 → MONTH 2</text>
            <text x={740} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>15/50 مستخدماً (30%) ← قفز إلى 39/50 مستخدماً (78%)</text>
            <text x={740} y={245} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>بـ 3 زيارات دعم فقط + تعيين مالك دعم واضح</text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            لا تكتفِ بتوقيع الاستلام؛ راقب الاستخدام الفعلي خلال الفترة الانتقالية
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
