import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04RiskChangeLink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  return (
    <ExecutiveBoardFrame title="ربط سجل المخاطر بطلبات التغيير لمنع زحف النطاق الصامت" statusLabel="GOVERNANCE LINK" statusColor={PMP_THEME.gold} sheetLabel="PMP 6.3 // 04 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={60} y1={365} x2={1140} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={200} y={298} scale={0.96} role="pm" mood="focused" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={200} y={132} w={235} text="الخطر تغيّر — أرفع طلب تغيير رسمي!" color="#92400E" bg="#FEF3C7" />
            <rect x={410} y={115} width={380} height={175} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={600} y={158} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>RISK → CHANGE REQUEST → REPORT</text>
            <text x={600} y={205} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تحديث خط الأساس أو الاحتياطي</text>
            <text x={600} y={245} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>+ رفع أعلى المخاطر للراعي بتوصية</text>
            <CartoonCharacter x={1000} y={298} scale={0.96} role="sponsor" mood="happy" facing="left" holding="key" />
            <CartoonSpeechBubble x={1000} y={132} w={225} text="كل شيء موثق بدون مفاجآت!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            السجل الذي لا يُحدَّث دورياً يتحول إلى أرشيف ميت لا ينقذ المشروع
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
