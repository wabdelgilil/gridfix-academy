import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01SingleSupplierRisk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stallEnter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const switchMove = spring({ frame: frame - 55, fps, config: SPRING_CRISP });
  const backupX = interpolate(switchMove, [0, 1], [150, 740]);

  return (
    <ExecutiveBoardFrame
      title="تحديد المخاطر: خطر المورد الوحيد وإنقاذ خط الإمداد"
      statusLabel="RISK IDENTIFICATION"
      statusColor={PMP_THEME.crimson}
      sheetLabel="PMP 6.1 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Upper Track (Primary Delayed) */}
          <line x1={80} y1={170} x2={1120} y2={170} stroke="#475569" strokeWidth={6} strokeDasharray="16,10" />
          {/* Lower Bypass Track (Backup Local) */}
          <path d="M 120 325 L 920 325 L 1040 245" fill="none" stroke={PMP_THEME.emerald} strokeWidth={6} />

          {/* Stalled Primary Truck */}
          <g opacity={stallEnter}>
            <rect x={470} y={108} width={150} height={54} rx={8} fill="#7F1D1D" stroke="#EF4444" strokeWidth={2.5} />
            <text x={545} y={139} textAnchor="middle" fill="#FCA5A5" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
              PRIMARY (-60k$)
            </text>
            <circle cx={500} cy={170} r={12} fill="#1E293B" stroke="#EF4444" strokeWidth={3} />
            <circle cx={590} cy={170} r={12} fill="#1E293B" stroke="#EF4444" strokeWidth={3} />
            <CartoonSpeechBubble x={545} y={40} w={230} text="تأخر المورد الوحيد أسبوعاً!" color="#991B1B" bg="#FEE2E2" />
          </g>

          {/* Moving Backup Truck */}
          <g transform={`translate(${backupX}, 264)`}>
            <rect x={0} y={0} width={165} height={54} rx={8} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={82} y={31} textAnchor="middle" fill="#A7F3D0" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
              BACKUP (2 DAYS)
            </text>
            <circle cx={32} cy={61} r={12} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <circle cx={132} cy={61} r={12} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={3} />
          </g>

          {/* Risk Owner PM */}
          <CartoonCharacter x={240} y={240} scale={0.96} role="pm" mood="happy" facing="right" holding="tablet" />
          <CartoonSpeechBubble x={250} y={88} w={235} text="مالك الخطر جهّز البديل مسبقاً!" color="#065F46" bg="#D1FAE5" />

          <text
            x={600}
            y={425}
            textAnchor="middle"
            fill="#E2E8F0"
            fontSize={18}
            fontWeight={900}
            fontFamily={IBM_ARABIC}
            style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
          >
            الخطر بدون مالك (Risk Owner) ومحفّز (Trigger) يظل مجرد ملاحظة في الاجتماع!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
