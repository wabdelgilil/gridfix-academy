import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02TrendThreshold: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({ frame: frame - 12, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="قراءة الاتجاهات (3 قراءات متتالية) وعتبة القرار"
      figureCode="FIG 7.4 // TREND & THRESHOLD"
      sheetLabel="PMP 7.4 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Axes */}
          <line x1={380} y1={345} x2={1060} y2={345} stroke="#334155" strokeWidth={3} />
          <line x1={380} y1={75} x2={380} y2={345} stroke="#334155" strokeWidth={3} />

          {/* Threshold Line at 8 days */}
          <line x1={380} y1={185} x2={1060} y2={185} stroke="#DC2626" strokeWidth={3} strokeDasharray="10,6" />
          <text x={1050} y={175} textAnchor="end" fill="#DC2626" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
            THRESHOLD: 8 DAYS
          </text>

          {/* Target Line at 6 days */}
          <line x1={380} y1={260} x2={1060} y2={260} stroke={PMP_THEME.emerald} strokeWidth={2.5} strokeDasharray="6,6" />
          <text x={1050} y={250} textAnchor="end" fill="#065F46" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
            TARGET: 6 DAYS
          </text>

          {/* Trend Polyline: Baseline 10d -> 9d -> 8d -> 7d */}
          <polyline
            points="440,115 620,150 800,185 980,222"
            fill="none"
            stroke="#0284C7"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={p}
          />
          {[
            { x: 440, y: 115, label: 'Base: 10d' },
            { x: 620, y: 150, label: 'W1: 9d' },
            { x: 800, y: 185, label: 'W2: 8d' },
            { x: 980, y: 222, label: 'W3: 7d' },
          ].map((pt) => (
            <g key={pt.label} opacity={p}>
              <circle cx={pt.x} cy={pt.y} r={10} fill="#0F172A" stroke="#0284C7" strokeWidth={3} />
              <text x={pt.x} y={pt.y - 18} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight={900} fontFamily={IBM_MONO}>
                {pt.label}
              </text>
            </g>
          ))}

          <CartoonCharacter x={180} y={278} scale={0.98} role="pm" mood="happy" facing="right" holding="tablet" />

          <text x={600} y={415} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            لا تحكم من قراءة واحدة! راقب 3 قراءات متتالية (9 ← 8 ← 7) للتأكد من التحسن الحقيقي
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
