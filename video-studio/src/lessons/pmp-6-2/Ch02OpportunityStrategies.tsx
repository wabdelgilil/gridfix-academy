import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02OpportunityStrategies: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const boostY = interpolate((frame % 70) / 70, [0, 0.5, 1], [0, -10, 0]);

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="استراتيجيات الفرص الأربع: استغلال، تعزيز، مشاركة، قبول"
      figureCode="FIG 6.2 // OPPORTUNITIES"
      sheetLabel="PMP 6.2 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={355} x2={1160} y2={355} stroke="#94A3B8" strokeWidth={4} />

          {/* 1. Exploit (100% Guarantee) */}
          <g opacity={enter}>
            <CartoonCharacter x={165} y={290 + boostY} scale={0.9} role="dev" mood="happy" facing="right" holding="key" />
            <CartoonSpeechBubble x={165} y={130} w={195} text="نضمّنها 100% بأمهر مهندس!" color="#065F46" bg="#D1FAE5" />
            <text x={165} y={398} textAnchor="middle" fill="#065F46" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              1. استغلال (Exploit)
            </text>
          </g>

          {/* 2. Enhance (Boost probability/impact) */}
          <g opacity={enter}>
            <CartoonCharacter x={455} y={290} scale={0.9} role="pm" mood="happy" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={455} y={130} w={215} text="كود جاهز يسرّع التسليم!" color="#1E3A8A" bg="#DBEAFE" />
            <text x={455} y={398} textAnchor="middle" fill="#1E3A8A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              2. تعزيز (Enhance)
            </text>
          </g>

          {/* 3. Share (Partner for bigger value) */}
          <g opacity={enter}>
            <CartoonCharacter x={715} y={290} scale={0.84} role="sponsor" mood="happy" facing="right" holding="clipboard" />
            <CartoonCharacter x={810} y={290} scale={0.84} role="stakeholder" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={762} y={130} w={205} text="شراكة لفرصة أكبر!" color="#92400E" bg="#FEF3C7" />
            <text x={762} y={398} textAnchor="middle" fill="#92400E" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              3. مشاركة (Share)
            </text>
          </g>

          {/* 4. Accept */}
          <g opacity={enter}>
            <CartoonCharacter x={1045} y={290} scale={0.9} role="worker" mood="happy" facing="left" holding="none" />
            <CartoonSpeechBubble x={1045} y={130} w={185} text="نستفيد لو تحققت!" color="#0F172A" bg="#F1F5F9" />
            <text x={1045} y={398} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              4. قبول (Accept)
            </text>
          </g>
        </svg>
      </div>
    </EditorialSheet>
  );
};
