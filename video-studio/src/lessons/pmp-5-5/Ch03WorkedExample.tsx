import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03WorkedExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const b2 = spring({ frame: frame - 35, fps, config: SPRING_CRISP });
  const b3 = spring({ frame: frame - 60, fps, config: SPRING_CRISP });
  const hQa = interpolate(b3, [0, 1], [0, 185]);
  const bob = Math.sin(frame * 0.09) * 2;

  return (
    <ExecutiveBoardFrame
      title="مثال محسوب بالأرقام: أي الخيارات الثلاثة يحمي أعلى صافي قيمة؟"
      statusLabel="VALUE CALCULATION"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 5.5 // 03 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Chart Panel Backdrop + Horizontal Gridlines */}
          <rect x={315} y={42} width={830} height={340} rx={14} fill="#0F172A" stroke="#1E293B" strokeWidth={2.5} />
          {[110, 165, 220, 275].map((gy) => (
            <line key={gy} x1={350} y1={gy} x2={1110} y2={gy} stroke="#1E293B" strokeWidth={1.5} strokeDasharray="6,6" />
          ))}
          <line x1={350} y1={335} x2={1110} y2={335} stroke="#475569" strokeWidth={3} />

          {/* Option 1: Marketing (-$20k net) */}
          <g opacity={b1}>
            <rect x={400} y={255} width={150} height={80} rx={8} fill="#DC2626" />
            <text x={475} y={242} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>NET -$20,000</text>
            <text x={475} y={365} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تسريع التسويق (+40k − 60k)</text>
          </g>

          {/* Option 2: Finance (-$35k exposed) */}
          <g opacity={b2}>
            <rect x={645} y={235} width={150} height={100} rx={8} fill="#F59E0B" />
            <text x={720} y={222} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>EXPOSED -$35k</text>
            <text x={720} y={365} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تأجيل المالية (+25k − 60k)</text>
          </g>

          {/* Option 3: QA Test Week (+$45k net saved) with Shield */}
          <g opacity={b3}>
            <rect x={890} y={335 - hQa} width={150} height={hQa} rx={8} fill={PMP_THEME.emerald} />
            <path d="M 965 88 L 990 98 L 990 120 C 990 134, 965 144, 965 144 C 965 144, 940 134, 940 120 L 940 98 Z" fill="#064E3B" stroke="#A7F3D0" strokeWidth={2.5} />
            <text x={965} y={122} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>✓</text>
            <text x={965} y={322 - hQa} textAnchor="middle" fill="#A7F3D0" fontSize={19} fontWeight={900} fontFamily={IBM_MONO}>NET +$45,000</text>
            <text x={965} y={365} textAnchor="middle" fill="#A7F3D0" fontSize={14} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>أسبوع الاختبار (60k − 15k)</text>
          </g>

          {/* PM on Left with Speech Bubble */}
          <line x1={40} y1={376} x2={300} y2={376} stroke="#334155" strokeWidth={4} />
          <CartoonCharacter x={165} y={308} bob={bob} scale={0.98} role="pm" mood="happy" facing="right" holding="tablet" />
          <CartoonSpeechBubble x={175} y={135} w={230} text="الاختبار يحمي 45,000$ صافي!" color="#065F46" bg="#D1FAE5" />

          <text x={600} y={425} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            القرار المعتمد: أسبوع الاختبار الإضافي يحمي صافي قيمة 45,000$ + تحديث خط الأساس
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
