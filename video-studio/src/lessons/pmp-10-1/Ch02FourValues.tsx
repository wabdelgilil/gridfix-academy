import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02FourValues: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const vals = [
    { a: 'الأفراد والتفاعل', b: 'على العمليات والأدوات', x: 280 },
    { a: 'المخرج العامل', b: 'على الوثائق الشاملة', x: 500 },
    { a: 'تعاون العميل', b: 'على تفاوض العقود', x: 720 },
    { a: 'الاستجابة للتغيير', b: 'على اتباع الخطة', x: 940 },
  ];
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="قيم الميثاق الرشيق الأربع (Agile Manifesto)" figureCode="FIG 10.1 // 4 AGILE VALUES" sheetLabel="PMP 10.1 // 02 / 03" referenceNote="PMBOK 8TH EDITION • AGILE GUIDE">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={140} y={288} scale={0.96} role="dev" mood="happy" facing="right" holding="tablet" />
          {vals.map((v, i) => (
            <g key={v.a} opacity={enter}>
              <rect x={v.x} y={130} width={195} height={165} rx={12} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
              <text x={v.x + 97} y={168} textAnchor="middle" fill={PMP_THEME.gold} fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>{`VALUE 0${i + 1}`}</text>
              <text x={v.x + 97} y={210} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>{v.a}</text>
              <text x={v.x + 97} y={252} textAnchor="middle" fill="#94A3B8" fontSize={13} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>{v.b}</text>
            </g>
          ))}
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            في ECO 2026: 60% من أسئلة الامتحان رشيقة وهجينة وتختبر العقلية لا الحفظ
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
