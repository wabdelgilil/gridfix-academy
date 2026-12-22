import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01QaVsQc: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 26, fps, config: SPRING_CRISP });
  const crateX = interpolate((frame % 120) / 120, [0, 1], [670, 960]);

  return (
    <ExecutiveBoardFrame
      title="ضمان الجودة (QA) مقابل مراقبة الجودة (QC)"
      statusLabel="PROCESS vs PRODUCT"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 5.4 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#334155" strokeWidth={4} />

          {/* LEFT: QA (AUDITING THE WORKER'S PROCESS BEFORE DEFECTS HAPPEN) */}
          <g opacity={leftEnter}>
            <text x={295} y={55} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={22} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              ضمان الجودة (QA) — فحص العملية والطريقة
            </text>
            {/* Worker operating assembly machine */}
            <CartoonCharacter x={185} y={308} scale={0.98} role="worker" mood="focused" facing="right" holding="wrench" />
            {/* Auditor PM checking clipboard beside worker */}
            <CartoonCharacter x={410} y={308} scale={0.98} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={345} y={150} w={215} text="نتأكد من اتباع الخطوات الصحيحة!" color="#064E3B" bg="#ECFDF5" />

            <text x={295} y={422} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              التدقيق (Quality Audit) = منع العيوب أثناء التنفيذ
            </text>
          </g>

          <line x1={595} y1={45} x2={595} y2={375} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* RIGHT: QC (INSPECTING FINISHED PRODUCT ON CONVEYOR) */}
          <g opacity={rightEnter}>
            <text x={900} y={55} textAnchor="middle" fill="#38BDF8" fontSize={22} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              مراقبة الجودة (QC) — فحص المخرج النهائي
            </text>
            {/* Conveyor Belt */}
            <rect x={645} y={335} width={450} height={18} rx={9} fill="#1E293B" stroke="#38BDF8" strokeWidth={2} />
            {/* Moving Crate */}
            <g transform={`translate(${crateX}, 280)`}>
              <rect x={-36} y={0} width={72} height={52} rx={6} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.5} />
              <text x={0} y={32} textAnchor="middle" fill="#38BDF8" fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
                UNIT #4
              </text>
            </g>

            <CartoonCharacter x={1020} y={280} scale={0.95} role="worker" mood="focused" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={930} y={145} w={195} text="نفحص المخرج قبل التسليم!" color="#0369A1" bg="#E0F2FE" />

            <text x={900} y={422} textAnchor="middle" fill="#7DD3FC" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              الفحص (Inspection) = اكتشاف العيوب في المنتج قبل العميل
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
