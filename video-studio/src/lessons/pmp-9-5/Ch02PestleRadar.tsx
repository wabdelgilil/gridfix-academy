import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02PestleRadar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const items = [
    { k: 'P - سياسي', v: 'قرارات حكومية', x: 270, y: 110 },
    { k: 'E - اقتصادي', v: 'فائدة وتضخم', x: 560, y: 110 },
    { k: 'S - اجتماعي', v: 'توقعات العملاء', x: 850, y: 110 },
    { k: 'T - تكنولوجي', v: 'أتمتة وAI', x: 270, y: 235 },
    { k: 'L - قانوني', v: 'ضرائب ولوائح', x: 560, y: 235 },
    { k: 'E - بيئي (ESG)', v: 'انبعاثات وتدوير', x: 850, y: 235 },
  ];
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="عدسات PESTLE الست ومراجعتها عند كل بوابة" figureCode="FIG 9.5 // PESTLE RADAR" sheetLabel="PMP 9.5 // 02 / 03" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={140} y={288} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          {items.map((it) => (
            <g key={it.k} opacity={enter}>
              <rect x={it.x} y={it.y} width={255} height={95} rx={12} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2} />
              <text x={it.x + 127} y={it.y + 38} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>{it.k}</text>
              <text x={it.x + 127} y={it.y + 72} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>{it.v}</text>
            </g>
          ))}
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            تحليل PESTLE يتكرر عند نقاط القرار، وليس مرة واحدة في بداية المشروع
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
