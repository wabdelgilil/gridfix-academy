import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch02SCurvePillars: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [20, 240], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorX = 110 + sweep * 560;

  const pvVal = Math.round(sweep * 500);
  const acVal = Math.round(sweep * 580);
  const evVal = Math.round(sweep * 400);

  return (
    <PmpDossierSheet
      title="منحنى القيمة المكتسبة (S-Curve) — كيف تتحرك الخطوط الثلاثة؟"
      sectionTag="FIG 4.3 // KINETIC S-CURVE"
      sheetLabel="PMP 4.3 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Grid & Axes */}
          {[120, 200, 280, 360].map((gy) => (
            <line key={gy} x1={110} y1={gy} x2={880} y2={gy} stroke="#E2E8F0" strokeWidth={1.5} />
          ))}
          <line x1={110} y1={380} x2={880} y2={380} stroke="#475569" strokeWidth={3} />
          <line x1={110} y1={55} x2={110} y2={380} stroke="#475569" strokeWidth={3} />

          {/* Sweeping Time Cursor */}
          <line x1={cursorX} y1={55} x2={cursorX} y2={380} stroke="#94A3B8" strokeWidth={2} strokeDasharray="6,6" />
          <text x={cursorX} y={405} textAnchor="middle" fill="#475569" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
            Month {Math.max(1, Math.round(sweep * 6))}
          </text>

          {/* 3 Kinetic S-Curves */}
          <path d="M 110 380 C 280 350, 440 195, 670 95" fill="none" stroke="#D97706" strokeWidth={6} strokeDasharray="900" strokeDashoffset={900 * (1 - sweep)} />
          <path d="M 110 380 C 310 355, 480 230, 670 165" fill="none" stroke="#0284C7" strokeWidth={6} strokeDasharray="900" strokeDashoffset={900 * (1 - sweep)} />
          <path d="M 670 165 C 745 135, 810 100, 870 70" fill="none" stroke="#0284C7" strokeWidth={3} strokeDasharray="7,5" opacity={0.4} />
          <path d="M 110 380 C 280 365, 440 290, 670 235" fill="none" stroke={PMP_THEME.emeraldDeep} strokeWidth={6} strokeDasharray="900" strokeDashoffset={900 * (1 - sweep)} />

          {/* Clean Live Readout Pills on Left Margin (Zero Overlap with Curves!) */}
          <g transform="translate(145, 72)">
            <text x={0} y={0} fill="#B45309" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              AC = ${acVal}k (المنصرف)
            </text>
            <text x={0} y={32} fill="#0369A1" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              PV = ${pvVal}k (المخطط)
            </text>
            <text x={0} y={64} fill={PMP_THEME.emeraldDeep} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              EV = ${evVal}k (المكتسب)
            </text>
          </g>

          {/* Red CV Gap Caliper + PM Character Inspecting */}
          {sweep > 0.75 && (
            <g>
              <line x1={670} y1={95} x2={670} y2={235} stroke="#DC2626" strokeWidth={5} />
              <circle cx={670} cy={95} r={8} fill="#D97706" />
              <circle cx={670} cy={165} r={8} fill="#0284C7" />
              <circle cx={670} cy={235} r={8} fill={PMP_THEME.emeraldDeep} />
              <text x={690} y={172} fill="#DC2626" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
                CV = -$180k!
              </text>
            </g>
          )}

          <CartoonCharacter x={1035} y={310} scale={1.08} role="pm" mood={sweep > 0.75 ? 'worried' : 'focused'} facing="left" holding="tablet" />
          <CartoonSpeechBubble
            x={1015}
            y={145}
            w={220}
            text={sweep > 0.75 ? 'صرفنا 580k وأنجزنا 400k فقط!' : 'نراقب تقاطع المنحنيات...'}
            color={sweep > 0.75 ? '#DC2626' : '#0369A1'}
            bg={sweep > 0.75 ? '#FEF2F2' : '#E0F2FE'}
          />

          <text x={600} y={442} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            كل انحراف يُقاس دائماً بالنسبة للقيمة المكتسبة (EV): تكلفة CV = EV−AC، وجدول SV = EV−PV!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
