import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01ScopeFence: React.FC = () => {
  const frame = useCurrentFrame();
  const requesterX = interpolate(frame, [20, 110, 190], [1020, 745, 890], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="سياج النطاق (Scope Statement) — منع زحف النطاق"
      sectionTag="SCOPE CREEP DEFENSE"
      sheetLabel="PMP 3.2 // 01"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Ground Line */}
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#94A3B8" strokeWidth={4} />

          {/* LEFT: ACTUAL CONSTRUCTION COMPOUND INSIDE SECURITY FENCE */}
          {/* Building Under Construction inside Fence */}
          <rect x={110} y={145} width={220} height={230} fill={PMP_THEME.emeraldDeep} stroke="#064E3B" strokeWidth={3} />
          <rect x={145} y={180} width={42} height={48} fill="#BAE6FD" />
          <rect x={250} y={180} width={42} height={48} fill="#BAE6FD" />
          <text x={220} y={125} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            داخل النطاق المعتمد ✓
          </text>

          <CartoonCharacter x={400} y={310} scale={0.95} role="worker" mood="happy" facing="right" holding="wrench" />

          {/* Physical Picket Security Fence */}
          {[70, 130, 190, 250, 310, 370, 430, 490].map((fx) => (
            <polygon key={fx} points={`${fx},255 ${fx + 10},235 ${fx + 20},255 ${fx + 20},375 ${fx},375`} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={2.5} />
          ))}
          <rect x={65} y={280} width={455} height={10} fill={PMP_THEME.emeraldDeep} />
          <rect x={65} y={335} width={455} height={10} fill={PMP_THEME.emeraldDeep} />

          {/* CENTER: CCB BOOM BARRIER GATEHOUSE */}
          <g transform="translate(590, 0)">
            {/* Guard Booth */}
            <rect x={-42} y={165} width={84} height={210} rx={6} fill="#FEF3C7" stroke="#B45309" strokeWidth={3} />
            <rect x={-52} y={145} width={104} height={26} rx={4} fill="#78350F" />
            <text x={0} y={163} textAnchor="middle" fill="#FEF08A" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
              CCB GATE
            </text>
            {/* Closed Striped Boom Barrier Arm */}
            <rect x={35} y={265} width={145} height={14} rx={4} fill="#DC2626" stroke="#7F1D1D" strokeWidth={2} />
            <rect x={65} y={265} width={22} height={14} fill="#FFF" />
            <rect x={115} y={265} width={22} height={14} fill="#FFF" />
            <CartoonCharacter x={0} y={310} scale={0.95} role="pm" mood="focused" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={0} y={95} w={215} text="ممنوع الدخول بدون طلب تغيير (CR)!" color="#92400E" bg="#FEF3C7" />
          </g>

          {/* RIGHT: STAKEHOLDER TRYING TO SNEAK IN SCOPE CREEP */}
          <g transform={`translate(${requesterX}, 0)`}>
            <CartoonCharacter x={0} y={310} scale={1.02} role="stakeholder" mood="worried" facing="left" holding="tablet" />
            <CartoonSpeechBubble x={0} y={155} w={195} text="أضيفوا ميزة سريعة مجاناً!" color="#DC2626" bg="#FEF2F2" />
          </g>

          <text x={600} y={428} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            توثيق الاستبعادات (Exclusions) وبوابة التغيير (CCB) هما السياج الحقيقي ضد زحف النطاق!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
