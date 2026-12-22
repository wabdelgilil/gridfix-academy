import React from 'react';
import { useCurrentFrame } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME } from '../../design/tokens';

export const Ch02WaterfallVsAgile: React.FC = () => {
  const frame = useCurrentFrame();
  const waterFlow = (frame * 3) % 30;
  const spin = (frame * 3.5) % 360;

  return (
    <PmpDossierSheet
      title="مزيج الامتحان: 40% تنبؤي (Waterfall) مقابل 60% رشيق/هجين"
      sectionTag="APPROACH MIX // 40 / 60"
      sheetLabel="PMP 0.3 // 02"
    >
      <div style={{ flex: 1, display: 'flex', padding: '22px 36px', gap: 28 }}>
        {/* RIGHT (RTL): 40% Predictive = Stepped Waterfall Cascade */}
        <div
          style={{
            flex: 1,
            border: '2px solid #0284C7',
            backgroundColor: '#FFFFFF',
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ fontSize: 23, fontWeight: 900, color: '#0284C7', textAlign: 'center' }}>
            40% تنبؤي — الشلال (Waterfall)
          </div>

          <svg viewBox="0 0 460 320" style={{ width: '100%', flex: 1, direction: 'ltr' }}>
            {/* 4 Rigid Waterfall Stone Steps */}
            {[
              { x: 30, y: 40, label: '1. المتطلبات' },
              { x: 130, y: 105, label: '2. التصميم' },
              { x: 230, y: 170, label: '3. التنفيذ' },
              { x: 330, y: 235, label: '4. الإطلاق' },
            ].map((st, idx) => (
              <g key={st.label}>
                <rect x={st.x} y={st.y} width="105" height="46" fill="#0F172A" />
                <text x={st.x + 52} y={st.y + 28} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold">
                  {st.label}
                </text>
                {idx < 3 && (
                  <path
                    d={`M ${st.x + 98} ${st.y + 46} Q ${st.x + 125} ${st.y + 46} ${st.x + 130} ${st.y + 65}`}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="6"
                    strokeDasharray="10 6"
                    strokeDashoffset={-waterFlow}
                  />
                )}
              </g>
            ))}
          </svg>

          <div style={{ fontSize: 17, fontWeight: 700, color: PMP_THEME.inkMuted, textAlign: 'center' }}>
            يتدفق من مرحلة لأخرى باتجاه واحد بعد اعتماد كل بوابة!
          </div>
        </div>

        {/* LEFT: 60% Agile/Hybrid = Continuous Spinning Sprint Loops */}
        <div
          style={{
            flex: 1,
            border: `2px solid ${PMP_THEME.emeraldDeep}`,
            backgroundColor: '#FFFFFF',
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ fontSize: 23, fontWeight: 900, color: PMP_THEME.emeraldDeep, textAlign: 'center' }}>
            60% رشيق وهجين — دورات متكررة (Agile / Hybrid)
          </div>

          <svg viewBox="0 0 460 320" style={{ width: '100%', flex: 1, direction: 'ltr' }}>
            {[
              { cx: 120, cy: 160, label: 'Sprint 1' },
              { cx: 235, cy: 160, label: 'Sprint 2' },
              { cx: 350, cy: 160, label: 'Sprint 3' },
            ].map((sp) => (
              <g key={sp.label}>
                <g transform={`translate(${sp.cx}, ${sp.cy}) rotate(${spin})`}>
                  <circle
                    cx="0"
                    cy="0"
                    r="44"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="7"
                    strokeDasharray="55 18"
                  />
                </g>
                <text x={sp.cx} y={sp.cy + 6} textAnchor="middle" fill="#064E3B" fontSize="15" fontWeight="bold">
                  {sp.label}
                </text>
              </g>
            ))}

            {/* Continuous Customer Value Delivery */}
            <line x1="75" y1="255" x2="395" y2="255" stroke="#D97706" strokeWidth="5" />
            <polygon points="395,245 415,255 395,265" fill="#D97706" />
            <text x="235" y="285" textAnchor="middle" fill="#B45309" fontSize="16" fontWeight="bold">
              تسليم مستمر + تكيّف سريع مع التغيير
            </text>
          </svg>

          <div style={{ fontSize: 17, fontWeight: 700, color: PMP_THEME.inkMuted, textAlign: 'center' }}>
            حلقات قصيرة (1–4 أسابيع) تُراجع مع العميل وتُسلّم قيمة متزايدة!
          </div>
        </div>
      </div>
    </PmpDossierSheet>
  );
};
