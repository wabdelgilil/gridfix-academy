import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch02CoqChart: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [20, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="منحنى التوازن الأمثل لتكلفة الجودة (Optimal CoQ)"
      sectionTag="COQ OPTIMIZATION"
      sheetLabel="PMP 5.3 // 02 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={140} y1={375} x2={1060} y2={375} stroke="#0F172A" strokeWidth={3} />
          <line x1={140} y1={55} x2={140} y2={375} stroke="#0F172A" strokeWidth={3} />

          {/* Failure Cost Curve (drops as quality rises) */}
          <path
            d="M 160 80 Q 380 265, 980 355"
            fill="none"
            stroke="#DC2626"
            strokeWidth={5}
            strokeDasharray="1000"
            strokeDashoffset={1000 * (1 - draw)}
          />
          <text x={240} y={105} fill="#DC2626" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
            تكاليف الفشل (Failure)
          </text>

          {/* Prevention + Appraisal Curve (rises as quality approaches 100%) */}
          <path
            d="M 160 355 Q 680 285, 980 95"
            fill="none"
            stroke="#0284C7"
            strokeWidth={5}
            strokeDasharray="1000"
            strokeDashoffset={1000 * (1 - draw)}
          />
          <text x={850} y={95} fill="#0369A1" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
            تكاليف الوقاية والتقييم
          </text>

          {/* Optimal Sweet Spot */}
          {draw > 0.65 && (
            <g transform="translate(610, 235)">
              <line x1={0} y1={-150} x2={0} y2={140} stroke={PMP_THEME.emeraldDeep} strokeWidth={3} strokeDasharray="6,4" />
              <circle cx={0} cy={0} r={14} fill={PMP_THEME.gold} stroke={PMP_THEME.emeraldDeep} strokeWidth={3} />
              <rect x={-115} y={-150} width={230} height={36} rx={18} fill={PMP_THEME.emeraldDeep} />
              <text x={0} y={-127} textAnchor="middle" fill="#FFF" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC}>
                نقطة الجودة المثلى (أقل تكلفة إجمالية)
              </text>
            </g>
          )}

          <text x={600} y={425} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            الهدف ليس "الكمال بأي ثمن"، بل تحقيق الجودة المطلوبة بأقل تكلفة إجمالية ممكنة!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
