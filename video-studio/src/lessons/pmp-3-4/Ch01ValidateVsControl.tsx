import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01ValidateVsControl: React.FC = () => {
  const frame = useCurrentFrame();
  const boxX = interpolate(frame, [20, 260], [120, 900], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const passedQC = boxX > 430;
  const passedVS = boxX > 810;

  return (
    <PmpDossierSheet
      title="ترتيب الامتحان الحاسم: Control Quality ← Validate Scope"
      sectionTag="ACCEPTANCE CONVEYOR"
      sheetLabel="PMP 3.4 // 01"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Factory Conveyor Belt */}
          <rect x={80} y={325} width={1040} height={22} rx={11} fill="#334155" stroke="#0F172A" strokeWidth={2.5} />
          {[140, 300, 460, 620, 780, 940, 1060].map((cx) => (
            <circle key={cx} cx={cx} cy={336} r={5} fill="#94A3B8" />
          ))}

          {/* STATION 1: HANGING OVERHEAD SCANNER ARCH (CONTROL QUALITY) */}
          <g transform="translate(390, 0)">
            <line x1={-60} y1={20} x2={-60} y2={70} stroke="#64748B" strokeWidth={3} />
            <line x1={60} y1={20} x2={60} y2={70} stroke="#64748B" strokeWidth={3} />
            <path d="M -95 70 H 95 V 120 H -95 Z" fill="#0284C7" stroke="#0369A1" strokeWidth={2.5} />
            <text x={0} y={96} textAnchor="middle" fill="#FFF" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              1. CONTROL QUALITY
            </text>
            <text x={0} y={114} textAnchor="middle" fill="#BAE6FD" fontSize={12} fontFamily={IBM_ARABIC}>
              فحص الجودة الداخلي أولاً
            </text>
            <CartoonCharacter x={0} y={248} scale={0.95} role="worker" mood="focused" facing="left" holding="wrench" />
            {passedQC && <CartoonSpeechBubble x={0} y={145} w={155} text="مطابق للمواصفات ✓" color="#0369A1" bg="#E0F2FE" />}
          </g>

          {/* STATION 2: CUSTOMER ACCEPTANCE PODIUM (VALIDATE SCOPE) */}
          <g transform="translate(835, 0)">
            <line x1={-60} y1={20} x2={-60} y2={70} stroke="#64748B" strokeWidth={3} />
            <line x1={60} y1={20} x2={60} y2={70} stroke="#64748B" strokeWidth={3} />
            <path d="M -95 70 H 95 V 120 H -95 Z" fill={PMP_THEME.emeraldDeep} stroke="#064E3B" strokeWidth={2.5} />
            <text x={0} y={96} textAnchor="middle" fill="#FFF" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              2. VALIDATE SCOPE
            </text>
            <text x={0} y={114} textAnchor="middle" fill="#A7F3D0" fontSize={12} fontFamily={IBM_ARABIC}>
              اعتماد واستلام العميل الرسمي
            </text>
            <CartoonCharacter x={0} y={248} scale={0.95} role="stakeholder" mood="happy" facing="left" holding="clipboard" />
            {passedVS && <CartoonSpeechBubble x={0} y={145} w={155} text="مقبول ومعتمد! ✓" color="#064E3B" bg="#ECFDF5" />}
          </g>

          {/* MOVING DELIVERABLE CRATE ON CONVEYOR */}
          <g transform={`translate(${boxX}, 268)`}>
            <rect x={-62} y={0} width={124} height={54} rx={6} fill={passedVS ? PMP_THEME.emeraldDeep : passedQC ? '#0284C7' : '#D97706'} stroke="#0F172A" strokeWidth={2.5} />
            <text x={0} y={33} textAnchor="middle" fill="#FFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
              {passedVS ? 'مقبول ✓' : passedQC ? 'مفحوص ✓' : 'المخرج'}
            </text>
          </g>

          <text x={600} y={422} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            قاعدة امتحان PMP: افحص جودة المخرج داخلياً (Control Quality) قبل أن تدعو العميل لاعتماده!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
