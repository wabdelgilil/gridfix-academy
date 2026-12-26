import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02OutputsDecisionLog: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="مخرجات التنفيذ وسجل القرارات وطلبات التغيير المعتمدة"
      figureCode="FIG 7.1 // DIRECT & MANAGE"
      sheetLabel="PMP 7.1 // 02 / 03"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={60} y1={355} x2={1140} y2={355} stroke="#94A3B8" strokeWidth={4} />

          {/* Left: Executing Work */}
          <g opacity={enter}>
            <CartoonCharacter x={220} y={288} scale={0.96} role="worker" mood="focused" facing="right" holding="wrench" />
            <CartoonSpeechBubble x={220} y={120} w={230} text="تسليم مخرجات + بيانات خام!" color="#0369A1" bg="#E0F2FE" />
          </g>

          {/* Center: Decision Log + Approved CR Gate */}
          <g opacity={enter}>
            <rect x={445} y={135} width={310} height={155} rx={12} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={600} y={175} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
              DECISION LOG &amp; APPROVED CRs
            </text>
            <text x={600} y={215} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              1. القرار + التاريخ + المبرر
            </text>
            <text x={600} y={250} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              2. تنفيذ طلبات التغيير المعتمدة فقط
            </text>
          </g>

          {/* Right: PM recording */}
          <g opacity={enter}>
            <CartoonCharacter x={970} y={288} scale={0.98} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={965} y={120} w={225} text="لا نعيد نقاش قرار موثق!" color="#065F46" bg="#D1FAE5" />
          </g>

          <text x={600} y={422} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            التنفيذ الناجح يقلل الاجتماعات غير المنتجة ويزيد القرارات الموثقة القابلة للمتابعة
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
