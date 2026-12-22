import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch02FloatSlack: React.FC = () => {
  const frame = useCurrentFrame();
  const delaySlide = interpolate(frame, [30, 150], [0, 85], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="التعويم (Float / Slack) — متى يهدد التأخير موعد التسليم؟"
      sectionTag="TOTAL FLOAT"
      sheetLabel="PMP 4.1 // 02 / 04"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* TOP TRACK: CRITICAL ACTIVITY (ZERO FLOAT - HITS DEADLINE IMMEDIATELY!) */}
          <text x={110} y={95} fill="#DC2626" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
            1. نشاط حرج (Float = 0): أي تأخير يدفع تاريخ التسليم!
          </text>
          <rect x={110} y={120} width={860} height={64} rx={8} fill="#FEF2F2" stroke="#DC2626" strokeWidth={2.5} />
          <rect x={118 + delaySlide} y={128} width={520} height={48} rx={6} fill="#DC2626" />
          <text x={378 + delaySlide} y={158} textAnchor="middle" fill="#FFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            نشاط B (تأخر يومين ←)
          </text>
          {/* Red Deadline Wall */}
          <line x1={638 + delaySlide} y1={108} x2={638 + delaySlide} y2={200} stroke="#991B1B" strokeWidth={5} />
          <CartoonCharacter x={1060} y={145} scale={0.85} role="pm" mood="worried" facing="left" holding="clipboard" />
          <CartoonSpeechBubble x={1020} y={62} w={180} text="تأخر موعد التسليم!" color="#DC2626" bg="#FEF2F2" />

          {/* BOTTOM TRACK: NON-CRITICAL ACTIVITY (FLOAT = 4 DAYS BUFFER) */}
          <text x={110} y={265} fill={PMP_THEME.emeraldDeep} fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC}>
            2. نشاط غير حرج (Total Float = 4 أيام): لديه وسادة أمان!
          </text>
          <rect x={110} y={290} width={860} height={64} rx={8} fill="#ECFDF5" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
          {/* Sliding Task inside its 4-day Float Buffer */}
          <rect x={118 + delaySlide} y={298} width={360} height={48} rx={6} fill="#0284C7" />
          <text x={298 + delaySlide} y={328} textAnchor="middle" fill="#FFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
            نشاط C (تأخر يومين ضمن السماح)
          </text>
          {/* Green Float Cushion Zone */}
          <rect x={485 + delaySlide} y={298} width={140 - delaySlide} height={48} rx={4} fill="#A7F3D0" stroke={PMP_THEME.emeraldDeep} strokeWidth={2} strokeDasharray="5,4" />
          {/* Fixed Project Deadline Wall */}
          <line x1={740} y1={276} x2={740} y2={370} stroke={PMP_THEME.emeraldDeep} strokeWidth={5} />
          <text x={740} y={268} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
            DEADLINE SAFE ✓
          </text>
          <CartoonCharacter x={1060} y={315} scale={0.85} role="worker" mood="happy" facing="left" holding="wrench" />

          <text x={600} y={432} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            التعويم الكلي (Total Float) = أقصى تأخير ممكن للنشاط دون تأخير تاريخ انتهاء المشروع!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
