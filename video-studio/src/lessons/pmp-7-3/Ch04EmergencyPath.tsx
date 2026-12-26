import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04EmergencyPath: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <EditorialSheet courseCode="PMP 2026" chapterTitle="فخ الامتحان: الطلب الطارئ له مسار سريع معلن، لا فوضى بلا سجل!" figureCode="FIG 7.3 // EXPEDITED CHANGE PATH" sheetLabel="PMP 7.3 // 04 / 05" referenceNote="PMBOK 8TH EDITION • ECO 2026">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={180} y={288} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={185} y={120} w={235} text="لا تنفيذ قبل قرار مكتوب!" color="#991B1B" bg="#FEE2E2" />
          <g opacity={enter}>
            <rect x={360} y={120} width={760} height={180} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={740} y={165} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>EXPEDITED PATH (PRE-DEFINED) ≠ SCOPE CREEP</text>
            <text x={740} y={212} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              حتى في الطوارئ: تسجيل سريع ← اعتماد مفوّض ← تحديث الخط الأساسي
            </text>
            <text x={740} y={252} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              في Agile: التغيير يدخل Product Backlog ويرتبه الـ Product Owner
            </text>
          </g>
          <text x={600} y={405} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            ما لا يُسجل في سجل التغييرات يتحول فوراً إلى زحف نطاق غير مضبوط
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
