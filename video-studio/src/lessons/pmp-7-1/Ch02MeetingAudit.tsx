import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02MeetingAudit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="تشريح الاجتماع المنتج: هدف + جدول أعمال + مخرج + مالك" statusLabel="MEETING VALUE" statusColor={PMP_THEME.gold} sheetLabel="PMP 7.1 // 02 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <rect x={45} y={32} width={1110} height={335} rx={14} fill="#0F172A" stroke="#1E293B" strokeWidth={3} />
          <line x1={45} y1={365} x2={1155} y2={365} stroke="#334155" strokeWidth={4} />
          <g opacity={enter}>
            <CartoonCharacter x={200} y={295} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={200} y={125} w={235} text="لا اجتماع بدون قرار أو مخرج!" color="#065F46" bg="#D1FAE5" />
            <rect x={400} y={85} width={700} height={225} rx={14} fill="#020617" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={750} y={128} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>PRODUCTIVE MEETING CHECKLIST</text>
            <text x={750} y={175} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>1. هدف محدد  •  2. جدول أعمال  •  3. مخرج واضح  •  4. مالك</text>
            <text x={750} y={225} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>النتيجة: وفر 7.5 ساعة أسبوعياً + زيادة القرارات من 4 إلى 9</text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            قبل إضافة أي اجتماع اسأل: ما القرار الذي ضاع بسبب غيابه؟
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
