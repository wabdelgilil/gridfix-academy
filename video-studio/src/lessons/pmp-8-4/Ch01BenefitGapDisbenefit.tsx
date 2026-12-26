import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01BenefitGapDisbenefit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const hBase = interpolate(enter, [0, 1], [0, 200]);
  const hActual = interpolate(enter, [0, 1], [0, 120]);
  const hTarget = interpolate(enter, [0, 1], [0, 80]);

  return (
    <ExecutiveBoardFrame
      title="تحقيق القيمة والضرر الجانبي (Disbenefit): فجوة المعالجة بعد 6 أشهر"
      statusLabel="BENEFITS REALIZATION"
      statusColor={PMP_THEME.gold}
      sheetLabel="PMP 8.4 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={330} y1={345} x2={830} y2={345} stroke="#475569" strokeWidth={3} />
          <line x1={330} y1={95} x2={330} y2={345} stroke="#475569" strokeWidth={3} />

          {/* Baseline 10d */}
          <rect x={375} y={345 - hBase} width={95} height={hBase} rx={6} fill="#64748B" />
          <text x={422} y={335 - hBase} textAnchor="middle" fill="#CBD5E1" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>10d</text>
          <text x={422} y={376} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>خط الأساس</text>

          {/* Actual 6d */}
          <rect x={535} y={345 - hActual} width={95} height={hActual} rx={6} fill="#F59E0B" />
          <text x={582} y={335 - hActual} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>6d (GAP)</text>
          <text x={582} y={376} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>الفعلي (فجوة يومين)</text>

          {/* Target 4d */}
          <rect x={695} y={345 - hTarget} width={95} height={hTarget} rx={6} fill={PMP_THEME.emerald} />
          <text x={742} y={335 - hTarget} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>4d</text>
          <text x={742} y={376} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>الهدف</text>

          {/* Disbenefit Box */}
          <g opacity={enter}>
            <rect x={860} y={105} width={295} height={180} rx={12} fill="#0F172A" stroke="#EF4444" strokeWidth={2.5} />
            <text x={1007} y={142} textAnchor="middle" fill="#FCA5A5" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>DISBENEFIT ALERT</text>
            <text x={1007} y={180} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              انتظار الحجوزات زاد (2 ← 3 أيام)
            </text>
            <text x={1007} y={220} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              العلاج: إعادة توزيع موظفَين (4k$)
            </text>
            <text x={1007} y={254} textAnchor="middle" fill={PMP_THEME.gold} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              +3,000 TXN / WEEK RECOVERED
            </text>
          </g>

          <CartoonCharacter x={155} y={278} scale={0.95} role="sponsor" mood="focused" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={165} y={115} w={215} text="نعالج التبني ولا نخفض الهدف!" color="#065F46" bg="#D1FAE5" />

          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الفائدة غير المقاسة لا يمكن الدفاع عنها؛ عالج فجوة التبني والضرر الجانبي مع مالك العمل
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
