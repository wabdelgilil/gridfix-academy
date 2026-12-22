import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04BenefitsOwner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const handover = interpolate(frame, [30, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const torchX = interpolate(handover, [0, 1], [325, 575]);
  const runnerX = interpolate(frame, [135, 290], [665, 1020], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const flameScale = 0.9 + 0.15 * Math.sin(frame * 0.25);

  return (
    <ExecutiveBoardFrame
      title="تسليم شعلة القيمة: من مدير المشروع إلى مالك الفائدة (Benefits Owner)"
      statusLabel="VALUE HANDOVER"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 1.2 // 04 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* Relay Stadium Track */}
          <rect x={40} y={325} width={1120} height={64} rx={8} fill="#1E293B" stroke="#334155" strokeWidth={2} />
          <line x1={60} y1={357} x2={1140} y2={357} stroke="#475569" strokeWidth={3} strokeDasharray="16,12" />

          {/* Project Closure Finish Tape at Center */}
          <line x1={590} y1={130} x2={590} y2={389} stroke={PMP_THEME.gold} strokeWidth={4} strokeDasharray="8,6" />
          <rect x={495} y={96} width={190} height={32} rx={16} fill={PMP_THEME.gold} />
          <text x={590} y={117} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={900} fontFamily={IBM_ARABIC}>
            بوابة الإغلاق (Closure)
          </text>

          {/* LEFT: PROJECT MANAGER HANDING OVER TORCH + BENEFITS REGISTER */}
          <CartoonCharacter x={260} y={295} scale={1.12} role="pm" mood="happy" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={240} y={135} w={215} text="سلّمت المخرج وسجل المنافع!" color="#0369A1" bg="#E0F2FE" />
          <text x={260} y={422} textAnchor="middle" fill="#38BDF8" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
            مدير المشروع (PM) — ينتهي دوره بالإغلاق
          </text>

          {/* MOVING GOLDEN VALUE TORCH + BENEFITS REGISTER */}
          <g transform={`translate(${torchX}, 240)`}>
            {/* Torch Handle */}
            <polygon points="-8,18 8,18 4,56 -4,56" fill="#92400E" stroke={PMP_THEME.gold} strokeWidth={2} />
            {/* Glowing Flame */}
            <g transform={`scale(${flameScale})`}>
              <path d="M 0 -22 C 16 -6, 14 16, 0 18 C -14 16, -16 -6, 0 -22 Z" fill={PMP_THEME.gold} />
              <path d="M 0 -10 C 8 0, 7 12, 0 14 C -7 12, -8 0, 0 -10 Z" fill="#FEF08A" />
            </g>
            {/* Register Pill */}
            <rect x={-58} y={62} width={116} height={26} rx={13} fill={PMP_THEME.gold} />
            <text x={0} y={80} textAnchor="middle" fill="#0F172A" fontSize={13} fontWeight={900} fontFamily={IBM_ARABIC}>
              سجل المنافع
            </text>
          </g>

          {/* RIGHT: BENEFITS OWNER RUNNING FORWARD MEASURING ROI (3-12 MONTHS) */}
          <g>
            {/* 3 Post-Closure Measurement Checkpoints */}
            {[
              { x: 760, m: 'شهر 3', v: '+25% ROI' },
              { x: 905, m: 'شهر 6', v: '+65% ROI' },
              { x: 1055, m: 'شهر 12', v: '+110% ROI' },
            ].map((cp, idx) => (
              <g key={idx} transform={`translate(${cp.x}, 215)`}>
                <line x1={0} y1={0} x2={0} y2={110} stroke={PMP_THEME.emerald} strokeWidth={3} strokeDasharray="5,4" />
                <rect x={-48} y={-40} width={96} height={42} rx={6} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={2} />
                <text x={0} y={-22} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={800} fontFamily={IBM_ARABIC}>
                  {cp.m}
                </text>
                <text x={0} y={-4} textAnchor="middle" fill={PMP_THEME.gold} fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
                  {cp.v}
                </text>
              </g>
            ))}

            {/* Benefits Owner Running */}
            <CartoonCharacter x={runnerX} y={295} scale={1.12} role="sponsor" mood="happy" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={910} y={115} w={215} text="نقيس الفائدة الفعلية للتشغيل!" color="#064E3B" bg="#ECFDF5" />

            <text x={895} y={422} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
              مالك الفائدة (Benefits Owner) — يقيس الأثر 3–12 شهراً
            </text>
          </g>

          {/* Bottom Rule */}
          <text x={600} y={454} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
            كل فائدة تحتاج 3 عناصر في خطة المنافع: مالك واضح + خط أساس + موعد قياس!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
