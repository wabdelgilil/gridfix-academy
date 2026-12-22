import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch05BenefitCurve: React.FC = () => {
  const frame = useCurrentFrame();
  const barGrow = interpolate(frame, [15, 300], [0, 1], { extrapolateRight: 'clamp' });
  const pmWalkOut = interpolate(frame, [40, 220], [220, 95], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="الفائدة المستدامة (Benefits) — العائد الذي يستمر بعد رحيل مدير المشروع"
      sectionTag="LONG-TERM BENEFITS"
      sheetLabel="PMP 1.1 // 05 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={80} y1={355} x2={1120} y2={355} stroke="#0F172A" strokeWidth={4} />

          {/* PM Waving Goodbye & Handing Over at Day 0 */}
          <CartoonCharacter x={pmWalkOut} y={290} scale={0.95} role="pm" mood="happy" facing="left" holding="clipboard" />
          <CartoonSpeechBubble x={175} y={135} w={195} text="سلّمت المشروع، بالتوفيق!" color="#0369A1" bg="#E0F2FE" />

          {/* Closure Divider */}
          <line x1={320} y1={65} x2={320} y2={355} stroke="#D97706" strokeWidth={3} strokeDasharray="8,6" />
          <text x={320} y={50} textAnchor="middle" fill="#B45309" fontSize={15} fontWeight={900} fontFamily={IBM_ARABIC}>
            نقطة التسليم والرحيل
          </text>

          {/* 3 Growing Benefit Pillars over Years 1, 2, 3 */}
          {[
            { x: 430, h: 95 * barGrow, front: '#064E3B', side: '#022C22', top: '#10B981', lbl: 'السنة 1: توفير تكاليف' },
            { x: 640, h: 165 * barGrow, front: '#047857', side: '#064E3B', top: '#34D399', lbl: 'السنة 2: رضا العملاء' },
            { x: 850, h: 235 * barGrow, front: '#D97706', side: '#92400E', top: '#FCD34D', lbl: 'السنة 3: عائد مالي مستدام' },
          ].map((b) => {
            const y = 355 - b.h;
            return (
              <g key={b.lbl}>
                <rect x={b.x} y={y} width={92} height={b.h} fill={b.front} />
                {b.h > 6 && (
                  <>
                    <polygon points={`${b.x + 92},${y} ${b.x + 112},${y - 14} ${b.x + 112},341 ${b.x + 92},355`} fill={b.side} />
                    <polygon points={`${b.x},${y} ${b.x + 20},${y - 14} ${b.x + 112},${y - 14} ${b.x + 92},${y}`} fill={b.top} />
                  </>
                )}
                <text x={b.x + 46} y={388} textAnchor="middle" fill={PMP_THEME.ink} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
                  {b.lbl}
                </text>
              </g>
            );
          })}

          {barGrow > 0.55 && (
            <g transform={`translate(900, ${92 - barGrow * 18})`}>
              <circle cx={0} cy={0} r={30} fill="#D97706" />
              <circle cx={0} cy={0} r={24} fill="#FBBF24" stroke="#FEF3C7" strokeWidth={2} />
              <text x={0} y={7} textAnchor="middle" fill="#78350F" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
                $$$+
              </text>
            </g>
          )}

          <text x={600} y={435} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الفائدة المستدامة (Benefit) تستمر في النمو لشهور وسنين بعد إغلاق المشروع!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
